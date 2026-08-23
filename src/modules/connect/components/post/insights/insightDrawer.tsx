import { createPortal } from "react-dom";
import { Icon } from "@iconify/react";
import { useEffect } from "react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import { getAllCommentsRequest } from "@/modules/connect/slice";
import type { InsightDrawerProps } from "@/modules/connect/types";

import InsightItem from "./insightItem";
import InsightInput from "./insightInput";

function InsightSkeleton() {
  return (
    <div className="flex gap-3 border-b border-border-default py-4">
      <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-gray-200" />

      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}

export default function InsightDrawer({
  onClose,
  post,
}: InsightDrawerProps) {
  const dispatch = useAppDispatch();
  const { insights } = STRINGS.connect;

  /**
   * IMPORTANT:
   * Never directly assume state.connect.comments exists.
   */
  const connectState = useAppSelector((state) => state.connect);

  const comments = connectState?.comments ?? [];
  const getCommentsLoading = connectState?.getCommentsLoading ?? false;
  const getCommentsError = connectState?.getCommentsError ?? null;

  useEffect(() => {
    if (!post?.id) return;

    dispatch(getAllCommentsRequest(post.id));
  }, [dispatch, post?.id]);

  return createPortal(
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-[999] bg-black/20 backdrop-blur-[1px]"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={insights.ariaLabel}
        className="
          fixed inset-x-0 bottom-0 z-[1000]
          flex h-[85dvh] w-full flex-col
          overflow-hidden
          rounded-t-2xl
          border-t border-border-default
          bg-background-card
          shadow-[0_-16px_40px_rgba(15,23,42,0.16)]

          sm:inset-x-auto
          sm:right-0
          sm:top-0
          sm:h-dvh
          sm:w-[min(92vw,440px)]
          sm:rounded-l-2xl
          sm:rounded-t-none
          sm:border-l
          sm:border-t-0
          sm:shadow-[-16px_0_40px_rgba(15,23,42,0.16)]
        "
      >
        {/* Header */}
        <header
          className="
            flex shrink-0
            items-center justify-between
            border-b border-border-default
            px-5 py-4
          "
        >
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              {insights.title}
            </h2>

            <span className="text-xs text-text-secondary">
              {getCommentsLoading
                ? insights.loading
                : `${comments.length} ${insights.title.toLowerCase()}`}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={insights.closeAriaLabel}
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-full
              text-text-secondary
              transition
              hover:bg-background-secondary
            "
          >
            <Icon icon={ICONS.cross} className="text-xl" />
          </button>
        </header>

        {/* Content */}
        <main className="min-h-0 flex-1 overflow-y-auto px-5">
          {getCommentsLoading ? (
            /*
             * ALWAYS render exactly 5 skeletons while loading.
             */
            Array.from({ length: 5 }, (_, index) => (
              <InsightSkeleton key={index} />
            ))
          ) : getCommentsError ? (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <p className="text-sm font-medium text-text-primary">
                  {insights.errorTitle}
                </p>

                <p className="mt-1 text-xs text-text-secondary">
                  {insights.errorDescription}
                </p>
              </div>
            </div>
          ) : comments.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <p className="text-sm font-medium text-text-primary">
                  {insights.emptyTitle}
                </p>

                <p className="mt-1 text-xs text-text-secondary">
                  {insights.emptyDescription}
                </p>
              </div>
            </div>
          ) : (
            comments.map((comment) => (
              <InsightItem
                key={comment.id}
                insight={{
                  id: comment.id,
                  authorName: comment.author?.name ?? insights.unknownAuthor,
                  authorColor: "",
                  createdAt: comment.createdAt,
                  content: comment.content,
                }}
              />
            ))
          )}
        </main>

        {/* Input */}
        <InsightInput postId={post.id} />
      </aside>
    </>,
    document.body,
  );
}
