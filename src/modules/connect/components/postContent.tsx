import { useState } from "react";
import type { PostContentProps } from "../types";

const PostContent = ({
  content,
  seeMoreLabel,
  seeLessLabel,
}: PostContentProps) => {
  const [expanded, setExpanded] = useState(false);

  const isLongContent = content.length > 120;

  return (
    <div className="px-4 pb-2 pt-3 sm:px-5">
      <p
        className={`min-w-0 max-w-full break-words text-[14.5px] leading-[1.55] text-text-primary [overflow-wrap:anywhere]  ${
          !expanded && isLongContent ? "line-clamp-5" : ""
        }`}
      >
        {content}
      </p>

      {isLongContent && (
        <button
          type="button"
          onClick={() => setExpanded((previous) => !previous)}
          className="mt-1 text-[13px] font-semibold text-primary-600 transition hover:text-primary-700"
        >
          {expanded ? seeLessLabel : seeMoreLabel}
        </button>
      )}
    </div>
  );
};

export default PostContent;
