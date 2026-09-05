import { createPortal } from "react-dom";
import { Icon } from "@iconify/react";
import { useEffect } from "react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import {
  getAllCommentsRequest,
  loadMoreCommentsRequest,
} from "@/modules/connect/slice";
import type { InsightDrawerProps } from "@/modules/connect/types";
import InsightInput from "./insightInput";
import InsightItem from "./insightItem";
import { InsightSkeleton } from "../skeleton";
import { store } from "@/store/store";

export default function InsightDrawer({ onClose, post }: InsightDrawerProps) {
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
  const loadMoreCommentsLoading =
    connectState?.loadMoreCommentsLoading ?? false;

  useEffect(() => {
    if (!post?.id) return;

    dispatch(getAllCommentsRequest(post.id));
  }, [dispatch, post?.id]);

  useEffect(() => {
    const scrollContainer = document.getElementById("insight-comment-scroll");
    if (!scrollContainer) return;

    const handleScroll = () => {
      const {
        pageComments,
        commentsLimit,
        hasMoreComments,
        loadMoreCommentsLoading,
        getCommentsLoading,
      } = store.getState().connect;

      const scrollTop = scrollContainer.scrollTop;
      const clientHeight = scrollContainer.clientHeight;
      const scrollHeight = scrollContainer.scrollHeight;

      const threshold = 250;
      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;
      if (getCommentsLoading || loadMoreCommentsLoading || !hasMoreComments)
        return;

      dispatch(
        loadMoreCommentsRequest({
          page: pageComments + 1,
          limit: commentsLimit,
          postId: post.id,
        }),
      );
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, []);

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
                : `${comments.length} ${insights.subtitle}`}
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
        <main
          id="insight-comment-scroll"
          className="min-h-0 flex-1 overflow-y-auto px-5"
        >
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
                  isLike: comment.isLiked,
                  likeCount: comment.likeCount,
                  isPending: comment.isPending,
                }}
              />
            ))
          )}

          {loadMoreCommentsLoading && (
            <div className="flex w-full items-center justify-center py-6">
              <Icon
                icon={ICONS.loading}
                className="h-6 w-6 animate-spin text-text-primary"
              />
            </div>
          )}
        </main>

        {/* Input */}
        <InsightInput postId={post.id} />
      </aside>
    </>,
    document.body,
  );
}
