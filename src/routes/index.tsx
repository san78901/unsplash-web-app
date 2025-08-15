import { createFileRoute } from "@tanstack/react-router";
import { imageQuerries } from "../utils/gallery";
import { useSuspenseQuery } from "@tanstack/react-query";
import PostImages from "../Components/PostImages";
import type { PostImageType } from "../type";

export const Route = createFileRoute("/")({
  loader: ({ context: { queryClient } }) => {
    queryClient.ensureQueryData(imageQuerries);
  },
  component: RouteComponent,
});

function RouteComponent() {
  const imgData = useSuspenseQuery(imageQuerries);
  return (
    <>
      <div className="flex flex-wrap ">
        {imgData.data.map((item: PostImageType) => (
          <PostImages key={item.id} {...item} />
        ))}
      </div>
    </>
  );
}
