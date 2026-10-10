import type { ProfilePostHashtagsProps } from "../types";

const PostHashtags = ({ hashtags }: ProfilePostHashtagsProps) => {
  if (!hashtags?.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-1.5 px-4 pb-3 sm:px-5">
      {hashtags.map((hashtag) => (
        <span
          key={hashtag.id}
          className="inline-flex items-center rounded-full bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-600"
        >
          #{hashtag.name}
        </span>
      ))}
    </div>
  );
};

export default PostHashtags;
