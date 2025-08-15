import { createFileRoute } from "@tanstack/react-router";
import { imageQuery } from "../utils/gallery";
import { useSuspenseQuery } from "@tanstack/react-query";
import type { TagsType } from "../type";

export const Route = createFileRoute("/$postId")({
  loader: ({ context: { queryClient }, params: { postId } }) => {
    return queryClient.ensureQueryData(imageQuery(postId));
  },
  component: RouteComponent,
});

function RouteComponent() {
  const postId = Route.useParams().postId;
  const { data } = useSuspenseQuery(imageQuery(postId));

  return (
    <div className="p-4">
      <img src={data.urls.regular} alt={data.alt_description} />
      <h4 className="text-xl my-2">{data.alt_description}</h4>
      <div className="flex items-center flex-wrap">
        {data.tags.map((item: TagsType) => (
          <p
            className="px-4 py-2 bg-gray-300 mx-2 my-2 rounded-md"
            key={item.title}
          >
            {item.title}
          </p>
        ))}
      </div>
      <div className="flex items-center">
        <img
          src={data.user.profile_image.medium}
          alt={data.user.bio}
          className="rounded-full my-2"
        />
        <p className="font-bold mx-2">{data.user.username}</p>
      </div>
    </div>
  );
}
