import { useState } from "react";
import type { PostContentProps } from "../types";

const PostContent = ({
  title,
  content,
  seeMoreLabel,
  seeLessLabel,
}: PostContentProps) => {
  const [expanded, setExpanded] = useState(false);

  const isLongContent = content.length > 250;

  return (
    <div className="px-4 pb-3 pt-3 sm:px-5">
      {title && (
        <h2 className="mb-2 font-sans text-[20px] font-bold leading-[1.25] tracking-[-0.01em] text-text-primary">
          {title}
        </h2>
      )}

      <p
        className={`min-w-0 max-w-full break-words font-sans text-[14.5px] font-normal leading-[1.55] tracking-[-0.005em] text-text-secondary [overflow-wrap:anywhere] ${
          !expanded && isLongContent ? "line-clamp-5" : ""
        }`}
      >
        {content}
      </p>

      {isLongContent && (
        <button
          type="button"
          onClick={() => setExpanded((previous) => !previous)}
          className="mt-1 font-sans text-[13px] font-semibold text-primary-600 transition-colors hover:text-primary-700"
        >
          {expanded ? seeLessLabel : seeMoreLabel}
        </button>
      )}
    </div>
  );
};

export default PostContent;
