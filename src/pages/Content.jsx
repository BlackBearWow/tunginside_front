import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import postApi from "../api/postApi.mjs";
import { useCategoriesStore } from "../store";
import Category from "./Category";
import Pagination from "./Pagination";
import PostDetail from "./PostDetail";
import PostList from "./PostList";
import PostListConfig from "./PostListConfig";

export default function Content() {
  const { abbr } = useParams();
  const categories = useCategoriesStore((state) => state.categories);
  const [params, setParams] = useSearchParams();
  const pageValue = Number(params.get("page"));
  const page =
    Number.isInteger(pageValue) && pageValue > 0 && pageValue <= 2147483647
      ? pageValue
      : 1;
  const search = params.get("search") ?? "";
  const postId = params.get("post_id");

  const [likeCut, setLikeCut] = useState(() => {
    const saved = localStorage.getItem("like_cut");
    return saved === "0" || !saved ? "-20" : saved;
  });
  const [size, setSize] = useState(() => localStorage.getItem("size") || "20");
  const [orderBy, setOrderBy] = useState(
    () => localStorage.getItem("orderby") || "",
  );
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);
  const request = useMemo(
    () => ({ abbr, page, like_cut: likeCut, size, orderby: orderBy, search }),
    [abbr, page, likeCut, size, orderBy, search],
  );
  const categoryNames = useMemo(
    () =>
      Object.fromEntries(
        categories.map((category) => [category.abbr, category.name]),
      ),
    [categories],
  );

  useEffect(() => {
    localStorage.setItem("like_cut", likeCut);
    localStorage.setItem("size", size);
    localStorage.setItem("orderby", orderBy);
  }, [likeCut, size, orderBy]);

  useEffect(() => {
    document.getElementById("content-scroll")?.scrollTo({ top: 0 });
  }, [abbr, page, search]);

  useEffect(() => {
    let active = true;
    postApi.getList(request).then(
      ({ data }) => {
        if (active) setResult({ request, revision, data });
      },
      () => {
        if (active) setResult({ request, revision, error: true });
      },
    );
    return () => {
      active = false;
    };
  }, [request, revision]);

  const current =
    result?.request === request && result.revision === revision ? result : null;
  const totalPages = Math.ceil((current?.data?.totalCount ?? 0) / Number(size));
  const reload = () => setRevision((value) => value + 1);

  function submitSearch(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("search").trim();
    setParams(query ? { search: query } : {});
  }

  function updateFilter(setValue, value) {
    setValue(value);
    if (page !== 1) {
      const next = new URLSearchParams(params);
      next.delete("page");
      setParams(next);
    }
  }

  return (
    <section className="board">
      <Category abbr={abbr} name={categoryNames[abbr]} />
      {postId && <PostDetail post_id={postId} getPosts={reload} />}
      <div className="board-toolbar">
        <PostListConfig
          config={{ likeCut, size, orderBy }}
          handlers={{
            setLikeCut: (value) => updateFilter(setLikeCut, value),
            setSize: (value) => updateFilter(setSize, value),
            setOrderBy: (value) => updateFilter(setOrderBy, value),
          }}
        />
        <form
          key={search}
          className="board-search"
          role="search"
          onSubmit={submitSearch}
        >
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="글 검색"
            aria-label="제목·본문 검색"
          />
          <button type="submit" aria-label="검색">
            <Search size={16} aria-hidden="true" />
          </button>
        </form>
      </div>
      <PostList
        posts={current?.data?.posts ?? []}
        selectedId={postId}
        isLoading={!current}
        hasError={current?.error}
        onRetry={reload}
        categoryNames={abbr ? null : categoryNames}
      />
      <Pagination page={page} totalPages={totalPages} />
    </section>
  );
}
