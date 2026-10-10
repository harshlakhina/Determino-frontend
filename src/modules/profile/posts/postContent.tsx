import { useState } from "react";
import type { ProfilePostContentProps } from "../types";

const PostContent = ({
  title,
  content,
  seeMoreLabel,
  seeLessLabel,
}: ProfilePostContentProps) => {
  const [expanded, setExpanded] = useState(false);

  const isLongContent = content.length > 250;

  return (
    <div className="px-4 pt-2.5 pb-2 sm:px-5">
      {title && (
        <h2 className="mb-2 text-[15.5px] sm:text-[17.5px] font-bold leading-snug tracking-tight text-text-primary break-words [overflow-wrap:anywhere]">
          {title}
        </h2>
      )}

      <p
        className={`min-w-0 max-w-full break-words whitespace-pre-line text-[14px] sm:text-[14.5px] font-normal leading-relaxed text-neutral-700 [overflow-wrap:anywhere] ${
          !expanded && isLongContent ? "line-clamp-5" : ""
        }`}
      >
        {content}
      </p>

      {isLongContent && (
        <button
          type="button"
          onClick={() => setExpanded((previous) => !previous)}
          className="mt-1.5 inline-flex items-center text-[13px] font-semibold text-primary-600 transition-colors hover:text-primary-700"
        >
          {expanded ? seeLessLabel : seeMoreLabel}
        </button>
      )}
    </div>
  );
};

export default PostContent;
