import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { usePostStore, useCategoriesStore } from "../store";
import { useEffect } from "react";
import postApi from "../api/postApi.mjs";
import PostBodyEditor from "../components/post/PostBodyEditor";
import {
  getPostBody,
  usePostBodyEditor,
} from "../components/post/postBodyConfig.mjs";

function EditPost() {
  const [searchParams] = useSearchParams();
  const postId = searchParams.get("post_id");
  const { post, fetchPost } = usePostStore();

  useEffect(() => {
    if (postId) fetchPost(postId);
  }, [fetchPost, postId]);

  if (!postId) return <p>수정할 글을 찾을 수 없습니다.</p>;
  if (!post || String(post.id) !== postId)
    return <p>글을 불러오는 중입니다.</p>;

  return <EditPostForm key={post.id} post={post} fetchPost={fetchPost} />;
}

function EditPostForm({ post, fetchPost }) {
  const navigate = useNavigate();
  const { categories } = useCategoriesStore();
  const category = categories.find((item) => item.abbr === post.category_abbr);
  const editor = usePostBodyEditor(post.content, post.richContent);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editor) return;
    const formData = new FormData(e.currentTarget);
    try {
      const data = { ...Object.fromEntries(formData), ...getPostBody(editor) };
      const response = await postApi.edit(post.id, data);
      if (response.status === 200 || response.status === 201) {
        console.log("글 수정 성공");
        fetchPost(post.id);
        navigate(-1);
      }
      console.log(response);
    } catch (error) {
      console.error("글 수정 에러", error);
      alert(
        error.response ? JSON.stringify(error.response.data) : error.message,
      );
    }
  };

  return (
    <section className="flex flex-col flex-1">
      <header className="board-heading">
        <h1>글 수정</h1>
        <Link to={"/category/" + post.category_abbr} className="board-control">
          {category?.name ?? post.category_name}
        </Link>
      </header>
      <form className="flex flex-col flex-1 gap-1 py-1" onSubmit={handleSubmit}>
        <div className="post-editor-fields">
          {!post.nickname && (
            <input
              type="password"
              placeholder="비밀번호"
              aria-label="비밀번호"
              name="password"
            />
          )}
          <input
            type="text"
            placeholder="글제목"
            aria-label="글제목"
            name="title"
            defaultValue={post.title}
          />
        </div>
        <PostBodyEditor editor={editor} />
        <div className="flex justify-end px-1">
          <button type="submit" className="board-primary">
            수정
          </button>
        </div>
      </form>
    </section>
  );
}

export default EditPost;
