import { useCallback, useEffect, useState } from "react";
import { useAppSelector } from "@/common/hooks/reduxHooks";

import PostListSkeleton from "../skeleton/postListSkeleton";
import PostCard from "./postCard";
import EmptyPostState from "./emptyPostState";
import CreatePost from "./createPost";
import CreatePostDialog from "./createPostDialog";
import PendingPost from "./pendingPost";

const PostList = () => {
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  const { posts, loading } = useAppSelector((state) => state.connect);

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
      </div>

      <CreatePostDialog
        open={isCreatePostOpen}
        onClose={handleCloseCreatePost}
      />
    </>
  );
};

export default PostList