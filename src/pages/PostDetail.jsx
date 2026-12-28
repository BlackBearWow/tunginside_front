import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useMemberStore, usePostStore } from "../store";
import DeleteModal from "../components/common/DeleteModal";
import postApi from "../api/postApi.mjs";
import CommentPage from "./CommentPage";
import PostBody from "../components/post/PostBody";

function PostDetail({ post_id, getPosts }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { post, fetchPost } = usePostStore();
  const { member } = useMemberStore();
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const handleLikeClick = async (e) => {
    e.preventDefault();
    try {
      const response = await postApi.like(post_id);
      if (response.status === 200 || response.status === 201) {
        fetchPost(post_id);
      }
    } catch (error) {
      console.error("좋아요 에러", error);
      alert(JSON.stringify(error.response.data));
    }
  };
  const handleDislikeClick = async (e) => {
    e.preventDefault();
    try {
      const response = await postApi.dislike(post_id);
      if (response.status === 200 || response.status === 201) {
        fetchPost(post_id);
      }
    } catch (error) {
      console.error("싫어요 에러", error);
      alert(JSON.stringify(error.response.data));
    }
  };
  const deletePostCallback = async ({ password }) => {
    try {
      const data = { password };
      const response = await postApi.delete(post_id, data);
      if (response.status === 200 || response.status === 201) {
        console.log("글 삭제");
        getPosts();
        const next = new URLSearchParams(params);
        next.delete("post_id");
        navigate({ search: next.size ? `?${next}` : "" }, { replace: true });
      }
    } catch (error) {
      console.error("글 삭제 에러", error);
      alert(JSON.stringify(error.response.data));
    }
  };
  useEffect(() => {
    if (post_id != undefined) {
      fetchPost(post_id);
      document.getElementById("content-scroll")?.scrollTo({ top: 0 });
    }
  }, [fetchPost, post_id]);
  if (post == null || String(post.id) !== String(post_id)) return null;
  return (
    <article aria-labelledby="post-detail-title">
      <header className="post-detail-header">
        <h2 id="post-detail-title" className="post-detail-title">
          {post.title}
        </h2>
        <div className="post-detail-meta">
          <span>{post.nickname ?? post.ip_addr ?? "익명"}</span>
          <time dateTime={post.create_at}>
            {post.create_at?.slice(0, 16).replace("T", " ")}
          </time>
          <span>조회 {post.view_count}</span>
        </div>
      </header>
      <div className="post-detail-body">
        <PostBody content={post.content} richContent={post.richContent} />
      </div>
      <div className="post-detail-actions">
        <div>
          <button
            type="button"
            className="board-primary"
            onClick={handleLikeClick}
          >
            추천 {post.post_like_count}
          </button>
          <button
            type="button"
            className="board-control"
            onClick={handleDislikeClick}
          >
            비추천 {post.post_dislike_count}
          </button>
        </div>
        <div>
          {(!post.nickname || member?.nickname === post.nickname) && (
            <Link className="board-control" to={`/editPost?post_id=${post_id}`}>
              수정
            </Link>
          )}
          {(!post.nickname ||
            member?.nickname === post.nickname ||
            member?.role === "ADMIN") && (
            <button
              type="button"
              className="board-control"
              onClick={() =>
                post.nickname
                  ? deletePostCallback({})
                  : setIsPostModalOpen(true)
              }
            >
              삭제
            </button>
          )}
        </div>
      </div>
      <DeleteModal
        title="글 비밀번호"
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onConfirm={deletePostCallback}
      ></DeleteModal>
      <CommentPage key={post_id} post_id={post_id} onChange={getPosts} />
    </article>
  );
}

export default PostDetail;
