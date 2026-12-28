export default function PostListConfig({ config, handlers }) {
  return (
    <div className="board-filters" role="group" aria-label="글 목록 설정">
      <select
        aria-label="정렬"
        value={config.orderBy}
        onChange={(event) => handlers.setOrderBy(event.target.value)}
      >
        <option value="">최신순</option>
        <option value="LIKE">추천순</option>
        <option value="DISLIKE">비추천순</option>
        <option value="VIEWCOUNT">조회순</option>
      </select>
      <select
        aria-label="최소 추천 수"
        value={config.likeCut}
        onChange={(event) => handlers.setLikeCut(event.target.value)}
      >
        <option value="-20">추천 전체</option>
        <option value="1">추천 1+</option>
        <option value="3">추천 3+</option>
        <option value="5">추천 5+</option>
      </select>
      <select
        aria-label="페이지당 글 수"
        value={config.size}
        onChange={(event) => handlers.setSize(event.target.value)}
      >
        <option value="10">10개씩</option>
        <option value="20">20개씩</option>
        <option value="30">30개씩</option>
        <option value="50">50개씩</option>
      </select>
    </div>
  );
}
