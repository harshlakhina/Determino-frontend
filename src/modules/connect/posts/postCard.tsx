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
      <article className="relative w-full min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(16,24,40,0.06),0_1px_3px_rgba(16,24,40,0.04)] transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(16,24,40,0.08),0_8px_20px_rgba(16,24,40,0.08)]">
        <PostHeader post={post} />

        <div className="flex flex-row gap-8">
          {/* Content */}
          <div className="min-w-0 flex-1 break-all">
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
          <div className="min-w-0 flex-1">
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

        <div>
          <div className="mx-8 h-0.5 bg-gray-100" />{" "}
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
