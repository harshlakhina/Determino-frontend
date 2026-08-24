import { useState } from "react";

import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { STRINGS } from "@/common/constants/string";

import type { PostCardProps } from "../types";
import {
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

const PostCard = ({ post }: PostCardProps) => {
  const { postList } = STRINGS.connect;
  const dispatch = useAppDispatch();

  const [showInsights, setShowInsights] = useState(false);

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

  return (
    <>
      <article className="w-full min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(16,24,40,0.06),0_1px_3px_rgba(16,24,40,0.04)] transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(16,24,40,0.08),0_8px_20px_rgba(16,24,40,0.08)]">
        <PostHeader post={post} />

        <PostImages
          images={imageAttachments}
          goToImageLabel={postList.goToImage}
        />

        <PostContent
          content={post.content}
          seeMoreLabel={postList.seeMore}
          seeLessLabel={postList.seeLess}
        />

        <PostHashtags hashtags={post.hashtags} />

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
        />
      </article>

      {showInsights && (
        <InsightDrawer onClose={() => setShowInsights(false)} post={post} />
      )}
    </>
  );
};

export default PostCard;
