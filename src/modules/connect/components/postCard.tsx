import { useRef, useState } from "react";
import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import type { HashtagSuggestion, PostCardProps } from "../types";
import {
  formatFileSize,
  getDocumentIcon,
  getPollPercentage,
  getRelativeTime,
  getTotalVotes,
} from "../utils";
import {
  helpfulRequest,
  postPollVoteRequest,
  removeHelpfulRequest,
  removeSave,
  saveRequest,
} from "../slice";
import InsightDrawer from "./insightDrawer";

const PostCard = ({ post }: PostCardProps) => {
  const { postList } = STRINGS.connect;
  const { postPollVoteLoading } = useAppSelector((state) => state.connect);
  const poll = post.poll;
  const totalVotes = poll ? getTotalVotes(poll.options) : 0;
  const dispatch = useAppDispatch();

  const [expanded, setExpanded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showInsights, setShowInsights] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  const imageAttachments =
    post.attachments?.filter((attachment) => attachment.type === "IMAGE") ?? [];

  const documentAttachments =
    post.attachments?.filter((attachment) => attachment.type === "DOCUMENT") ??
    [];

  const linkAttachments =
    post.attachments?.filter((attachment) => attachment.type === "LINK") ?? [];

  const hasImages = imageAttachments.length > 0;
  const hasMultipleImages = imageAttachments.length > 1;
  const isLongContent = post.content.length > 120;

  function handleHelpful() {
    if (post.isHelpful) {
      dispatch(removeHelpfulRequest(post.id));
    } else {
      dispatch(helpfulRequest(post.id));
    }
  }

  function handleSave() {
    if (post.isSaved) {
      dispatch(removeSave(post.id));
    } else {
      dispatch(saveRequest(post.id));
    }
  }

  function handleScroll() {
    const el = scrollRef.current;

    if (!el) return;

    setActiveSlide(Math.round(el.scrollLeft / el.clientWidth));
  }

  function goToSlide(index: number) {
    const el = scrollRef.current;

    if (!el) return;

    el.scrollTo({
      left: index * el.clientWidth,
      behavior: "smooth",
    });

    setActiveSlide(index);
  }

  function handlePollButton(pollId: string) {
    dispatch(postPollVoteRequest({ postId: post.id, optionId: pollId }));
  }

  return (
    <>
      <div className="w-full min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(16,24,40,0.06),0_1px_3px_rgba(16,24,40,0.04)] transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(16,24,40,0.08),0_8px_20px_rgba(16,24,40,0.08)]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-5 sm:pt-5">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <Icon icon={ICONS.user} className="text-2xl" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex flex-wrap items-center gap-x-2">
                <span className="truncate text-[15px] font-semibold leading-[1.3] text-text-primary">
                  {post.author.name}
                </span>

                <span className="truncate rounded-md bg-primary-50 px-1.5 py-[1px] text-[11px] font-semibold leading-[1.4] text-primary-600">
                  {post.author.exam}
                </span>
              </div>

              <span className="text-[12.5px] leading-[1.4] text-text-secondary">
                {getRelativeTime(post.createdAt)}
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label={postList.moreOptions}
            className="shrink-0 rounded-full p-2 text-text-secondary transition hover:bg-background-secondary hover:text-text-primary"
          >
            <Icon icon={ICONS.menuDots} className="text-lg" />
          </button>
        </div>

        {/* Images */}
        {hasImages && (
          <div className="px-4 pb-1 pt-3 sm:px-5">
            <div className="relative w-full select-none overflow-hidden rounded-xl bg-background-secondary">
              {hasMultipleImages && (
                <div className="pointer-events-none absolute right-2.5 top-2.5 z-10 rounded-full bg-black/55 px-2.5 py-1 text-[11.5px] font-semibold tracking-wide text-white">
                  {activeSlide + 1} / {imageAttachments.length}
                </div>
              )}

              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {imageAttachments.map((attachment, index) => (
                  <div
                    key={attachment.id ?? index}
                    className="w-full shrink-0 snap-center snap-always"
                  >
                    <img
                      src={attachment.url}
                      alt={attachment.fileName}
                      className="max-h-[380px] w-full object-contain"
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>

              {hasMultipleImages && (
                <div className="pointer-events-none absolute bottom-2.5 left-0 right-0 flex items-center justify-center gap-1.5">
                  {imageAttachments.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`${postList.goToImage} ${index + 1}`}
                      onClick={() => goToSlide(index)}
                      className={`pointer-events-auto h-1.5 rounded-full transition-all duration-300 ${
                        activeSlide === index
                          ? "w-5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
                          : "w-1.5 bg-white/60 hover:bg-white/90"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="px-4 pb-2 pt-3 sm:px-5">
          <p
            className={`min-w-0 max-w-full break-words text-[14.5px] leading-[1.55] text-text-primary [overflow-wrap:anywhere] ${
              !expanded && isLongContent ? "line-clamp-2" : ""
            }`}
          >
            {post.content}
          </p>

          {isLongContent && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-1 text-[13px] font-semibold text-primary-600 transition hover:text-primary-700"
            >
              {expanded ? postList.seeLess : postList.seeMore}
            </button>
          )}
        </div>

        {/* Hashtags */}
        {post.hashtags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-4 pb-3 sm:px-5">
            {post.hashtags.map((hashtag: HashtagSuggestion) => (
              <span
                key={hashtag.id}
                className="inline-flex items-center border border-primary-200 bg-primary-50 px-2.5 py-1 text-[12px] font-medium text-primary-600 transition-colors hover:border-primary-300 hover:bg-primary-100"
              >
                #{hashtag.name}
              </span>
            ))}
          </div>
        )}

        {/* Documents */}
        {documentAttachments.length > 0 && (
          <div className="space-y-2 px-4 pb-3 sm:px-5">
            {documentAttachments.map((document) => (
              <div
                key={document.id}
                className="flex items-center gap-3 rounded-xl border border-border-default bg-background-secondary p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <Icon
                    icon={getDocumentIcon(document.mimeType)}
                    className="text-xl"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-text-primary">
                    {document.fileName}
                  </p>

                  <p className="mt-0.5 text-[11px] text-text-secondary">
                    {formatFileSize(document.fileSize)}
                  </p>
                </div>

                <a
                  href={document.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg border border-border-default bg-white px-3 py-1.5 text-[12px] font-semibold text-primary-600 transition hover:bg-primary-50"
                >
                  {postList.open}
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Links */}
        {linkAttachments.length > 0 && (
          <div className="space-y-2 px-4 pb-3 sm:px-5">
            {linkAttachments.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-border-default bg-background-secondary p-3 transition hover:border-primary-600 hover:bg-primary-50"
              >
                <p className="truncate text-[13px] font-medium text-primary-600">
                  {link.url}
                </p>
              </a>
            ))}
          </div>
        )}

        {/* Poll */}
        {poll && (
          <div className="px-4 pb-3 sm:px-5">
            <div className="space-y-2">
              {poll.options.map((option) => {
                const percentage = getPollPercentage(
                  option.voteCount,
                  totalVotes,
                );

                return (
                  <button
                    onClick={() => handlePollButton(option.id)}
                    disabled={
                      postPollVoteLoading ||
                      poll.options.some((option) => option.isSelected)
                    }
                    key={option.id}
                    type="button"
                    className={`group relative flex w-full items-center overflow-hidden rounded-xl border text-left transition-all duration-200 ${
                      option.isSelected
                        ? "border-primary-200 bg-primary-50/60"
                        : "border-border-default bg-surface-primary hover:border-primary-100 hover:bg-primary-50/30"
                    }`}
                  >
                    <div
                      className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                        option.isSelected
                          ? "bg-primary-100/70"
                          : "bg-primary-50/80"
                      }`}
                      style={{ width: `${percentage}%` }}
                    />

                    <div className="relative z-10 flex min-h-[46px] w-full items-center justify-between gap-3 px-3.5 py-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                            option.isSelected
                              ? "border-primary-500 bg-primary-500"
                              : "border-text-tertiary"
                          }`}
                        >
                          {option.isSelected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          )}
                        </span>

                        <span
                          className={`truncate text-[14px] leading-5 ${
                            option.isSelected
                              ? "font-semibold text-primary-700"
                              : "font-medium text-text-primary"
                          }`}
                        >
                          {option.text}
                        </span>
                      </div>

                      <span
                        className={`shrink-0 text-xs font-semibold tabular-nums ${
                          option.isSelected
                            ? "text-primary-600"
                            : "text-text-tertiary"
                        }`}
                      >
                        {percentage}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-1 flex items-center px-3 py-1.5 sm:px-4">
          {/* Helpful */}
          <button
            type="button"
            onClick={handleHelpful}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium transition sm:flex-none sm:px-5 ${
              post.isHelpful
                ? "text-primary-600"
                : "text-text-secondary hover:bg-background-secondary hover:text-primary-600"
            }`}
          >
            <Icon icon={ICONS.like} className="text-[17px]" />

            {post.helpfulCount === 0 ? (
              <span>{postList.helpful}</span>
            ) : (
              <span>
                {post.helpfulCount} {postList.helpful}
              </span>
            )}
          </button>

          {/* Insights */}
          <button
            type="button"
            onClick={() => setShowInsights(true)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium text-text-secondary transition hover:bg-background-secondary hover:text-primary-600 sm:flex-none sm:px-5"
          >
            <Icon icon={ICONS.insights} className="text-[17px]" />

            {post.replyCount === 0 ? (
              <span>{postList.insights}</span>
            ) : (
              <span>
                {post.replyCount} {postList.insights}
              </span>
            )}
          </button>

          {/* Save */}
          <button
            type="button"
            onClick={handleSave}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium transition sm:flex-none sm:px-5 ${
              post.isSaved
                ? "text-primary-600"
                : "text-text-secondary hover:bg-background-secondary hover:text-primary-600"
            }`}
          >
            <Icon icon={ICONS.bookmark} className="text-[17px]" />

            {post.isSaved ? (
              <span>{postList.saved}</span>
            ) : (
              <span>{postList.save}</span>
            )}
          </button>

          {/* Share */}
          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium text-text-secondary transition hover:bg-background-secondary hover:text-primary-600 sm:flex-none sm:px-5"
          >
            <Icon icon={ICONS.share} className="text-[17px]" />
            <span>{postList.share}</span>
          </button>
        </div>
      </div>

      {/* Insight Drawer */}
      {showInsights && (
        <InsightDrawer onClose={() => setShowInsights(false)} post={post} />
      )}
    </>
  );
};

export default PostCard;
