import { useNavigate, useParams, Link } from "react-router-dom";
import { useMemberStore, useCategoriesStore } from "../store";
import postApi from "../api/postApi.mjs";
import MyButton from "../components/common/MyButton";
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
    <div className="flex flex-col flex-auto bg-white dark:bg-black grow">
      <Link to={"/category/" + abbr} className="p-1 text-2xl">
        {currentCategory?.name ?? abbr}
      </Link>
      <hr></hr>
      <p className="p-1 text-xl">글쓰기</p>
      <hr></hr>
      <form className="flex flex-col flex-auto gap-y-1" onSubmit={handleSubmit}>
        {!member && (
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
        ></input>
        <PostBodyEditor editor={editor} />
        <div className="flex justify-end">
          <MyButton>등록</MyButton>
        </div>
      </form>
    </div>
  );
}

export default WritePost;
