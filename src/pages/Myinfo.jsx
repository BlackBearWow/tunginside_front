import { useNavigate, Link } from "react-router-dom";
import { useMemberStore, useCategoriesStore } from "../store";
import MyButton from "../components/common/MyButton";
import DisabledInputLabel from "../components/common/DisabledInputLabel";
import memberApi from "../api/memberApi.mjs";
import categoryApi from "../api/categoryApi.mjs";

function Myinfo() {
  const { member, logoutMember, fetchMember } = useMemberStore();
  const { fetchCategories } = useCategoriesStore();
  const navigate = useNavigate();
  const handleCategoryDelete = async (e, abbr) => {
    e.preventDefault();
    try {
      const response = await categoryApi.delete({ abbr });
      if (response.status === 200 || response.status === 201) {
        alert("카테고리 삭제 성공!");
        fetchCategories();
        fetchMember();
      }
      console.log(response);
    } catch (error) {
      console.error("카테고리 삭제 에러", error);
      alert(JSON.stringify(error.response.data));
    }
  };
  const handleOnClick = async (e) => {
    e.preventDefault();
    try {
      const response = await memberApi.delete();
      if (response.status === 200 || response.status === 201) {
        alert("탈퇴 성공!");
        logoutMember();
        navigate("/");
      }
      console.log(response);
    } catch (error) {
      console.error("탈퇴 에러", error);
      alert(JSON.stringify(error.response.data));
    }
  };
  return (
    <div className="compact-page">
      <h1>내 정보</h1>
      <form>
        <DisabledInputLabel
          id="userid"
          label="아이디"
          defaultValue={member.userid}
        ></DisabledInputLabel>
        <DisabledInputLabel
          id="nickname"
          label="닉네임"
          defaultValue={member.nickname}
        ></DisabledInputLabel>
        <div className="flex justify-end py-1 gap-1">
          <Link to="/myinfoedit" className="board-control">
            내 정보 수정
          </Link>
          <MyButton onClick={handleOnClick}>탈퇴하기</MyButton>
        </div>
      </form>
      <h2>내 카테고리</h2>
      {member.categoryList.length > 0 ? (
        member.categoryList.map((v) => (
          <div key={v.id} className="flex items-center justify-between py-1">
            <Link to={`/category/${v.abbr}`}>{v.name}</Link>
            <MyButton onClick={(e) => handleCategoryDelete(e, v.abbr)}>
              삭제
            </MyButton>
          </div>
        ))
      ) : (
        <p className="text-sm">카테고리가 없습니다.</p>
      )}
    </div>
  );
}

export default Myinfo;
