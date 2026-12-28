import { Link, useLocation } from "react-router-dom";

function displayDate(value) {
  return value ? value.slice(5, 16).replace("T", " ") : "";
}

export default function PostList({
  posts,
  selectedId,
  isLoading,
  hasError,
  onRetry,
  categoryNames,
}) {
  const { pathname, search } = useLocation();

  if (isLoading)
    return (
      <p className="board-status" role="status">
        게시글을 불러오는 중입니다.
      </p>
    );
  if (hasError) {
    return (
      <div className="board-status" role="status">
        게시글을 불러오지 못했습니다.{" "}
        <button type="button" onClick={onRetry}>
          다시 시도
        </button>
      </div>
    );
  }
  if (!posts.length)
    return (
      <p className="board-status" role="status">
        표시할 글이 없습니다.
      </p>
    );

  return (
    <div className="post-list">
      <div className="post-grid post-columns" aria-hidden="true">
        <span className="post-column-title">
          {categoryNames && (
            <span className="post-category-desktop">게시판</span>
          )}
          제목
        </span>
        <span>작성자</span>
        <span>작성일</span>
        <span>조회</span>
        <span>추천</span>
      </div>
      <ul aria-label="게시글 목록">
        {posts.map((post) => {
          const query = new URLSearchParams(search);
          query.set("post_id", post.id);
          const selected = String(post.id) === selectedId;
          const category = categoryNames?.[post.abbr];
          return (
            <li key={post.id}>
              <Link
                className="post-grid post-row"
                to={{ pathname, search: `?${query}` }}
                aria-current={selected ? "true" : undefined}
              >
                <span className="post-row-title">
                  {category && (
                    <span className="post-category-desktop" title={category}>
                      {category}
                    </span>
                  )}
                  <span className="post-title-text" title={post.title}>
                    {post.title}
                  </span>
                  {post.comment_count > 0 && (
                    <span
                      className="post-comment-count"
                      aria-label={`댓글 ${post.comment_count}개`}
                    >
                      [{post.comment_count}]
                    </span>
                  )}
                </span>
                <span className="post-meta">
                  {category && (
                    <span className="post-category-mobile">{category}</span>
                  )}
                  <span
                    className="post-author"
                    title={post.nickname ?? post.ip_addr ?? "익명"}
                  >
                    {post.nickname ?? post.ip_addr ?? "익명"}
                  </span>
                  <time dateTime={post.create_at}>
                    {displayDate(post.create_at)}
                  </time>
                  <span className="post-metric">
                    <span>조회 </span>
                    {post.view_count}
                  </span>
                  <span className="post-metric">
                    <span>추천 </span>
                    {post.post_like_count}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
