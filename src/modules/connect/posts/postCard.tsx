import { useEffect, useState } from "react";

import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import type { PostCardProps } from "../types";
import {
  clearHelpfulSuccess,
  helpfulRequest,
  postPollVoteRequest,
  removeHelpfulRequest,
  removeSave,
  saveRequest,
} from "../slice";

import HelpfulToast from "./helpfulToast";
import InsightDrawer from "./insightDrawer";
import PostActions from "./postActions";
import PostContent from "./postContent";
import PostDocuments from "./postDocuments";
import PostHashtags from "./postHashtags";
import PostHeader from "./postHeader";
import PostImages from "./postImages";
import PostLinks from "./postLinks";
import PostPoll from "./postPoll";

const PostCard = ({ post }: PostCardProps) => {
  const { postList } = STRINGS.connect;

  const dispatch = useAppDispatch();

  const helpfulLoading = useAppSelector(
    (state) => state.connect.helpfulLoading[post.id] ?? false,
  );

  const helpfulSuccess = useAppSelector(
    (state) => state.connect.helpfulSuccess[post.id] ?? false,
  );

  const [showInsights, setShowInsights] = useState(false);
  const [showHelpfulToast, setShowHelpfulToast] = useState(false);

  const imageAttachments =
    post.attachments?.filter((attachment) => attachment.type === "IMAGE") ?? [];

  const documentAttachments =
    post.attachments?.filter((attachment) => attachment.type === "DOCUMENT") ??
    [];

  const linkAttachments =
    post.attachments?.filter((attachment) => attachment.type === "LINK") ?? [];

  const handleHelpful = () => {
    if (post.isHelpful) {
      dispatch(removeHelpfulRequest(post.id));
    } else {
      dispatch(helpfulRequest(post.id));
    }
  };

  const handleSave = () => {
    if (post.isSaved) {
      dispatch(removeSave(post.id));
    } else {
      dispatch(saveRequest(post.id));
    }
  };

  const handlePollVote = (optionId: string) => {
    dispatch(
      postPollVoteRequest({
        postId: post.id,
        optionId,
      }),
    );
  };

  useEffect(() => {
    if (!helpfulSuccess) return;

    setShowHelpfulToast(true);
    dispatch(clearHelpfulSuccess(post.id));
  }, [helpfulSuccess, dispatch, post.id]);

  return (
    <div className="relative">
      <article className="group relative w-full min-w-0 rounded-2xl border border-border-default/80 bg-background-card transition-all duration-200 hover:border-border-strong hover:shadow-[0_4px_24px_rgba(87,70,223,0.06)]">
        {/* Post Author Header */}
        <PostHeader post={post} />

        {/* Post Body: 50/50 split on desktop when images exist, stacked on mobile; full width otherwise */}
        {imageAttachments.length > 0 ? (
          <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4">
            {/* Left Column: Content & Hashtags */}
            <div className="min-w-0 flex-1">
              <PostContent
                title={post.title}
                content={post.content}
                seeMoreLabel={postList.seeMore}
                seeLessLabel={postList.seeLess}
              />
              <PostHashtags hashtags={post.hashtags} />
            </div>

            {/* Right Column: Images */}
            <div className="min-w-0 flex-1 md:max-w-[50%]">
              <PostImages
                images={imageAttachments}
                goToImageLabel={postList.goToImage}
              />
            </div>
          </div>
        ) : (
          <>
            <PostContent
              title={post.title}
              content={post.content}
              seeMoreLabel={postList.seeMore}
              seeLessLabel={postList.seeLess}
            />
            <PostHashtags hashtags={post.hashtags} />
          </>
        )}

        {/* Document Attachments */}
        {documentAttachments.length > 0 && (
          <PostDocuments
            documents={documentAttachments}
            openLabel={postList.open}
          />
        )}

        {/* Link Attachments */}
        {linkAttachments.length > 0 && <PostLinks links={linkAttachments} />}

        {/* Poll */}
        {post.poll && <PostPoll poll={post.poll} onVote={handlePollVote} />}

        {/* Divider & Actions */}
        <div>
          <div className="mx-4 sm:mx-5 border-t border-border-default/60" />
          <PostActions
            post={post}
            labels={postList}
            onHelpful={handleHelpful}
            onInsights={() => setShowInsights(true)}
            onSave={handleSave}
            helpfulLoading={helpfulLoading}
          />
        </div>
      </article>

      {showInsights && (
        <InsightDrawer onClose={() => setShowInsights(false)} post={post} />
      )}

      {showHelpfulToast && (
        <HelpfulToast onClose={() => setShowHelpfulToast(false)} />
      )}
    </div>
  );
};

export default PostCard;
