import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { STRINGS } from "@/common/constants/string";

import type { PostCardProps } from "../types";
import {
  clearHelpfulSuccess,
  helpfulRequest,
  postPollVoteRequest,
  removeHelpfulRequest,
  removeSave,
  saveRequest,
} from "../slice";

import InsightDrawer from "./insightDrawer";
import PostHeader from "./postHeader";
import PostImages from "./postImages";
import PostContent from "./postContent";
import PostDocuments from "./postDocuments";
import PostLinks from "./postLinks";
import PostPoll from "./postPoll";
import PostActions from "./postActions";
import PostHashtags from "./postHashtags";
import HelpfulToast from "./helpfulToast";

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
      <article className="relative w-full min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(16,24,40,0.06),0_1px_3px_rgba(16,24,40,0.04)] transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(16,24,40,0.08),0_8px_20px_rgba(16,24,40,0.08)]">
        <PostHeader post={post} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {/* Content */}
          <div className="min-w-0 flex flex-col justify-between">
            <PostContent
              title={post.title}
              content={post.content}
              seeMoreLabel={postList.seeMore}
              seeLessLabel={postList.seeLess}
            />

            <div className="mt-4">
              <PostHashtags hashtags={post.hashtags} />
            </div>
          </div>

          {/* Images */}
          <div className="min-w-0 w-full">
            <PostImages
              images={imageAttachments}
              goToImageLabel={postList.goToImage}
            />
          </div>
        </div>
        <PostDocuments
          documents={documentAttachments}
          openLabel={postList.open}
        />

        <PostLinks links={linkAttachments} />

        {post.poll && <PostPoll poll={post.poll} onVote={handlePollVote} />}

        <PostActions
          post={post}
          labels={postList}
          onHelpful={handleHelpful}
          onInsights={() => setShowInsights(true)}
          onSave={handleSave}
          helpfulLoading={helpfulLoading}
        />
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
