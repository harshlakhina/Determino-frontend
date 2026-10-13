import { useCallback, useState } from "react";
import { useAppSelector } from "@/common/hooks/reduxHooks";

import PostListSkeleton from "../skeleton/postListSkeleton";
import PostCard from "./postCard";
import EmptyPostState from "./emptyPostState";
import CreatePost from "./createPost";
import CreatePostDialog from "./createPostDialog";
import PendingPost from "./pendingPost";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import CaughtUp from "@/common/components/caughtUp";

const PostList = () => {
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  const { posts, postsPagination } = useAppSelector((state) => state.connect);

  const { loading, loadMoreLoading, hasMore } = postsPagination;

  const handleOpenCreatePost = () => {
    setIsCreatePostOpen(true);
  };

  const handleCloseCreatePost = useCallback(() => {
    setIsCreatePostOpen(false);
  }, []);

  return (
    <>
      <div className="w-full min-w-0 space-y-4">
        <CreatePost onClick={handleOpenCreatePost} />

        {posts.length === 0 ? (
          loading ? (
            <PostListSkeleton />
          ) : (
            <EmptyPostState />
          )
        ) : (
          posts.map((post) =>
            post.isPending ? (
              <PendingPost key={post.id} name={post.author.name} />
            ) : (
              <PostCard key={post.id} post={post} />
            ),
          )
        )}

        {loadMoreLoading && (
          <div className="flex w-full items-center justify-center">
            <Icon
              icon={ICONS.loading}
              className="h-6 w-6 animate-spin text-text-primary"
            />
          </div>
        )}

        {!hasMore && posts.length > 0 && (
          <CaughtUp
            title="You're all caught up"
            description="You've reached the end of your posts."
          />
        )}
      </div>

      <CreatePostDialog
        open={isCreatePostOpen}
        onClose={handleCloseCreatePost}
      />
    </>
  );
};

export default PostList;
