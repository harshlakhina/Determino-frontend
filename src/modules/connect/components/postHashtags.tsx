import type { PostHashtagsProps } from "../types";

const PostHashtags = ({ hashtags }: PostHashtagsProps) => {
  if (!hashtags?.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-1.5 px-4 pb-3 sm:px-5">
      {hashtags.map((hashtag) => (
        <span
          key={hashtag.id}
          className="inline-flex items-center border border-primary-200 bg-primary-50 px-2.5 py-1 text-[12px] font-medium text-primary-600 transition-colors hover:border-primary-300 hover:bg-primary-100"
        >
          #{hashtag.name}
        </span>
      ))}
    </div>
  );
};

export default PostHashtags;
