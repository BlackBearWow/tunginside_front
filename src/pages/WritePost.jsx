import { useNavigate, useParams, Link } from "react-router-dom";
import { useMemberStore, useCategoriesStore } from "../store";
import postApi from "../api/postApi.mjs";
import PostBodyEditor from "../components/post/PostBodyEditor";
import {
  getPostBody,
  usePostBodyEditor,
} from "../components/post/postBodyConfig.mjs";

function WritePost() {
  const navigate = useNavigate();
  const { abbr } = useParams();
  const { categories } = useCategoriesStore();
  const { member } = useMemberStore();
  const editor = usePostBodyEditor();
  const currentCategory = categories.find((v) => v.abbr === abbr);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editor) return;
    const formData = new FormData(e.currentTarget);
    try {
      const data = {
        ...Object.fromEntries(formData),
        ...getPostBody(editor),
        abbr,
      };
      const response = await postApi.write(data);
      if (response.status === 200 || response.status === 201) {
        console.log("글쓰기 성공");
        navigate("/category/" + abbr);
      }
      console.log(response);
    } catch (error) {
      console.error("글쓰기 에러", error);
      alert(
        error.response ? JSON.stringify(error.response.data) : error.message,
      );
    }
  };
  return (
    <section className="flex flex-col flex-1">
      <header className="board-heading">
        <h1>글쓰기</h1>
        <Link to={"/category/" + abbr} className="board-control">
          {currentCategory?.name ?? abbr}
        </Link>
      </header>
      <form className="flex flex-col flex-1 gap-1 py-1" onSubmit={handleSubmit}>
        <div className="post-editor-fields">
          {!member && (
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
          />
        </div>
        <PostBodyEditor editor={editor} />
        <div className="flex justify-end px-1">
          <button type="submit" className="board-primary">
            등록
          </button>
        </div>
      </form>
    </section>
  );
}

export default WritePost;
