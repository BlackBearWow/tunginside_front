import { useEffect, useState } from "react";
import { useMemberStore } from "../store";
import DeleteModal from "../components/common/DeleteModal";
import InputLabel from "../components/common/InputLabel";
import MyButton from "../components/common/MyButton";
import commentApi from "../api/commentApi.mjs";

function sortComments(comments) {
  const byId = new Map(
    comments.map((comment) => [comment.id, { ...comment, replies: [] }]),
  );
  const roots = [];
  for (const comment of byId.values()) {
    const parent = byId.get(comment.prev_comment_id);
    if (parent) parent.replies.push(comment);
    else roots.push(comment);
  }
  const sorted = [];
  const visited = new Set();
  function visit(comment, depth) {
    if (visited.has(comment.id)) return;
    visited.add(comment.id);
    sorted.push({ ...comment, nestedCount: depth });
    for (const reply of comment.replies) visit(reply, depth + 1);
  }
  for (const root of roots) visit(root, 0);
  return sorted;
}

function CommentPage({ post_id, onChange }) {
  const { member } = useMemberStore();
  const [commentId, setCommentId] = useState(1);
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");
  const [isSelectedCommentAnonymous, setIsSelectedCommentAnonymous] =
    useState(false);
  const [isCommentEditOpen, setIsCommentEditOpen] = useState(false);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [isNestedCommentOpen, setIsNestedCommentOpen] = useState(false);
  const [revision, setRevision] = useState(0);
  const [loadingFailed, setLoadingFailed] = useState(false);
  const reload = () => setRevision((value) => value + 1);

  useEffect(() => {
    let active = true;
    commentApi.get(post_id).then(
      ({ data }) => {
        if (!active) return;
        setComments(sortComments(data));
        setLoadingFailed(false);
      },
      () => {
        if (active) setLoadingFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [post_id, revision]);
  const handleEditCommentSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.comment_id = commentId;
    try {
      const response = await commentApi.edit(data);
      if (response.status === 200 || response.status === 201) {
        console.log("댓글수정 성공!");
        setIsCommentEditOpen(false);
        reload();
      }
      console.log(response);
    } catch (error) {
      console.error("댓글수정 에러", error);
      alert(JSON.stringify(error.response.data));
    }
  };
  const commentDeletemodalCallback = async ({
    password,
    comment_id = commentId,
  }) => {
    try {
      const data = { comment_id, password };
      const response = await commentApi.delete(data);
      if (response.status === 200 || response.status === 201) {
        console.log("댓글삭제 성공!");
        reload();
        onChange();
      }
      console.log(response);
    } catch (error) {
      console.error("댓글삭제 에러", error);
      alert(JSON.stringify(error.response.data));
    }
  };
  const handleWriteComment = async (e, prev_comment_id) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    if (prev_comment_id != null) data.prev_comment_id = prev_comment_id;
    if (data.content == "") {
      alert("내용을 입력해주세요");
      return;
    }
    try {
      const response = await commentApi.write(post_id, data);
      if (response.status === 200 || response.status === 201) {
        console.log("댓글쓰기 성공!");
        reload();
        onChange();
        setIsNestedCommentOpen(false);
        setCommentInput("");
      }
      console.log(response);
    } catch (error) {
      console.error("댓글쓰기 에러", error);
      alert(JSON.stringify(error.response.data));
    }
  };
  return (
    <section className="comment-section" aria-label="댓글">
      <h3 className="comment-heading">
        댓글 <span>{comments.length}</span>
      </h3>
      {loadingFailed && (
        <p className="board-status" role="status">
          댓글을 불러오지 못했습니다.{" "}
          <button type="button" onClick={reload}>
            다시 시도
          </button>
        </p>
      )}
      <DeleteModal
        title="댓글 비밀번호"
        isOpen={isCommentModalOpen}
        onClose={() => setIsCommentModalOpen(false)}
        onConfirm={commentDeletemodalCallback}
      ></DeleteModal>
      {comments.map((v) => (
        <div
          key={v.id}
          className="comment-row"
          style={{ "--comment-indent": Math.min(v.nestedCount, 3) }}
        >
          <div className="comment-meta">
            <div className="comment-author">
              <strong>{v.nickname ?? v.ip_addr ?? "익명"}</strong>
              <time dateTime={v.create_at}>
                {v.create_at.slice(5, 16).replace("T", " ")}
              </time>
            </div>
            <div className="comment-actions">
              {/* 내가 쓴 댓글이면 수정 버튼이 뜬다 */}
              {member && v.nickname == member.nickname && (
                <MyButton
                  className="px-2"
                  onClick={() => {
                    setCommentId(v.id);
                    setIsCommentEditOpen(true);
                    setIsSelectedCommentAnonymous(false);
                    setIsNestedCommentOpen(false);
                  }}
                >
                  수정
                </MyButton>
              )}
              {/* 내가 쓴 댓글이거나 관리자면 삭제 버튼이 뜬다 */}
              {member &&
                (v.nickname == member.nickname || member.role === "ADMIN") && (
                  <>
                    <MyButton
                      className="px-2"
                      onClick={() => {
                        setCommentId(v.id);
                        commentDeletemodalCallback({ comment_id: v.id });
                      }}
                    >
                      삭제
                    </MyButton>
                  </>
                )}
              {/* 익명이 쓴 댓글이면 수정, 삭제 버튼이 뜸 */}
              {!v.nickname && (
                <>
                  <MyButton
                    className="px-2"
                    onClick={() => {
                      setCommentId(v.id);
                      setIsCommentEditOpen(true);
                      setIsSelectedCommentAnonymous(true);
                      setIsNestedCommentOpen(false);
                    }}
                  >
                    수정
                  </MyButton>
                  <MyButton
                    className="px-2"
                    onClick={() => {
                      setCommentId(v.id);
                      setIsCommentModalOpen(true);
                    }}
                  >
                    삭제
                  </MyButton>
                </>
              )}
              <MyButton
                className="px-2"
                onClick={() => {
                  setCommentId(v.id);
                  setIsNestedCommentOpen(true);
                  setIsCommentEditOpen(false);
                }}
              >
                답글
              </MyButton>
            </div>
          </div>
          <p className="comment-body">
            {v.deleted ? "삭제된 댓글입니다." : v.content}
          </p>
          {isNestedCommentOpen && v.id == commentId && (
            <form
              className="comment-form"
              onSubmit={(e) => handleWriteComment(e, v.id)}
            >
              <InputLabel name="content" label="답글"></InputLabel>
              {!member && (
                <InputLabel
                  name="password"
                  label="비밀번호"
                  type="password"
                ></InputLabel>
              )}
              <MyButton className="px-2">답글작성</MyButton>
            </form>
          )}
          {isCommentEditOpen && v.id == commentId && (
            <form className="comment-form" onSubmit={handleEditCommentSubmit}>
              {isSelectedCommentAnonymous && (
                <InputLabel name="password" label="비밀번호" type="password" />
              )}
              <InputLabel
                name="content"
                label="댓글 내용"
                defaultValue={v.content}
              />
              <MyButton>수정 저장</MyButton>
            </form>
          )}
        </div>
      ))}
      <form
        className="comment-form comment-compose"
        onSubmit={handleWriteComment}
      >
        <InputLabel
          name="content"
          label="댓글"
          value={commentInput}
          onChange={(e) => setCommentInput(e.target.value)}
        ></InputLabel>
        {!member && (
          <InputLabel
            name="password"
            label="비밀번호"
            type="password"
          ></InputLabel>
        )}
        <button type="submit" className="board-primary">
          댓글 작성
        </button>
      </form>
    </section>
  );
}

export default CommentPage;
