import { queryOptions } from "@tanstack/react-query";

export const imageQuerries = queryOptions({
  queryKey: ["img"],
  queryFn: () => getImages(),
});

export const imageQuery = (postId: string) =>
  queryOptions({
    queryKey: ["imgId", { postId }],
    queryFn: () => getImage(postId),
  });

export async function getImages() {
  try {
    const req = await fetch(
      `https://api.unsplash.com/photos/?page=1&order_by=latest`,
      {
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_API_KEY}`,
        },
      }
    );

    if (!req.ok == true) {
      new Error(`Error ${req}`);
    }
    const res = await req.json();
    return res;
  } catch (error) {
    console.log(error);
  }
}

async function getImage(postId: string) {
  try {
    const req = await fetch(`https://api.unsplash.com/photos/${postId}`, {
      headers: {
        Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_API_KEY}`,
      },
    });

    if (!req.ok == true) {
      new Error(`Error ${req}`);
    }

    const res = await req.json();
    return res;
  } catch (error) {
    console.log(error);
  }
}

export async function getSearchResult(query: string, pageNo: number) {
  try {
    const req = await fetch(
      `https://api.unsplash.com/search/photos?page=${pageNo}&query=${query}`,
      {
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_API_KEY}`,
        },
      }
    );

    if (!req.ok == true) {
      new Error(`Error ${req}`);
    }
    const res = await req.json();
    return res;
  } catch (error) {
    console.log(error);
  }
}
