import { FaRegHeart } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { FaDownload } from "react-icons/fa6";
import type { PostImageType } from "../type";
import { Link } from "@tanstack/react-router";

function PostImages({ id, urls, alt_description, user }: PostImageType) {
  return (
    <Link
      to="/$postId"
      params={{ postId: id }}
      className="m-2 relative inset-0 cursor-pointer card"
    >
      <img
        src={urls.small}
        alt={alt_description}
        className="object-cover align-middle max-w-full min-h-full"
      />
      <div className="absolute inset-0 hidden">
        <div className="absolute top-2 right-3 *:mr-4 *:bg-white *:px-4 *:py-2 *:rounded-md">
          <button className="cursor-pointer">
            <FaRegHeart />
          </button>
          <button className="cursor-pointer">
            <FaPlus />
          </button>
          <button className="cursor-pointer">
            <FaDownload />
          </button>
        </div>
        <div className="absolute bottom-1.5 left-2">
          <img
            src={user.profile_image.small}
            alt={user.name}
            className="mb-1 rounded-md"
          />
          <h5 className="text-white text-xl">{user.name}</h5>
        </div>
      </div>
    </Link>
  );
}

export default PostImages;
