import { useCallback, useEffect, useState } from "react";
import { useAppSelector } from "@/common/hooks/reduxHooks";

import PostListSkeleton from "../skeleton/postListSkeleton";
import PostCard from "./postCard";
import EmptyPostState from "./emptyPostState";
import CreatePost from "./createPost";
import CreatePostDialog from "./createPostDialog";

const PostList = () => {
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  const { posts, loading, createPostData } = useAppSelector(
    (state) => state.connect,
  );

  const handleOpenCreatePost = () => {
    setIsCreatePostOpen(true);
  };

  const handleCloseCreatePost = useCallback(() => {
    setIsCreatePostOpen(false);
  }, []);

  useEffect(() => {
    if (createPostData) {
      setIsCreatePostOpen(false);
    }
  }, [createPostData]);

  return (
    <>
      <div className="space-y-4">
        {loading ? (
          <PostListSkeleton />
        ) : (
          <>
            <CreatePost onClick={handleOpenCreatePost} />

            {posts.length === 0 ? (
              <EmptyPostState />
            ) : (
              posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            )}
          </>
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
