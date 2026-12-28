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
    <div className="flex flex-col flex-auto bg-white dark:bg-black grow">
      <Link to={"/category/" + post.category_abbr} className="p-1 text-2xl">
        {category?.name ?? post.category_name}
      </Link>
      <hr></hr>
      <p className="p-1 text-xl">글 수정</p>
      <hr></hr>
      <form className="flex flex-col flex-auto gap-y-1" onSubmit={handleSubmit}>
        {!post.nickname && (
          <input
            type="password"
            className="border p-1"
            placeholder="비밀번호"
            name="password"
          ></input>
        )}
        <input
          type="text"
          className="border p-1"
          placeholder="글제목"
          name="title"
          defaultValue={post.title}
        ></input>
        <PostBodyEditor editor={editor} />
        <div className="flex justify-end">
          <button className="bg-blue-400 rounded p-1 px-3">수정</button>
        </div>
      </form>
    </div>
  );
}

export default EditPost;
