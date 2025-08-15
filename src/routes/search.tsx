import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import type { PostImageType, SearchValue } from "../type";
import PostImages from "../Components/PostImages";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoMdArrowForward } from "react-icons/io";
import { useState } from "react";
import { getSearchResult } from "../utils/gallery";

export const Route = createFileRoute("/search")({
  validateSearch: (search: SearchValue) => {
    return {
      query: search.query,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { query } = Route.useSearch();
  const [pageNo, setPage] = useState(1);

  const { isLoading, data } = useQuery({
    queryKey: ["searchValue", query],
    queryFn: () => getSearchResult(query, pageNo),
  });

  return (
    <>
      {isLoading ? (
        <h3 className="text-center text-2xl">Loading...</h3>
      ) : (
        <>
          <div className="flex flex-wrap">
            {data.results.map((item: PostImageType) => (
              <PostImages key={item.id} {...item} />
            ))}
          </div>

          <div className="flex items-center justify-center my-4">
            <button
              className="px-4 py-2 bg-yellow-500 text-white mx-4 rounded-md text-2xl cursor-pointer"
              onClick={() => setPage((pageNo) => pageNo - 1)}
            >
              <IoArrowBackOutline />
            </button>
            <p>
              {pageNo} of {data.total_pages}
            </p>
            <button
              className="px-4 py-2 bg-yellow-500 text-white mx-4 rounded-md text-2xl cursor-pointer"
              onClick={() => setPage((pageNo) => pageNo + 1)}
            >
              <IoMdArrowForward />
            </button>
          </div>
        </>
      )}
    </>
  );
}
