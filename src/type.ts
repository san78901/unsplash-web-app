export interface PostImageType {
  id: string;
  urls: {
    small: string;
  };
  alt_description: string;
  user: {
    name: string;
    profile_image: {
      small: string;
    };
  };
}

export interface TagsType {
  type: string;
  title: string;
}

export interface SearchValue {
  query: string;
}
