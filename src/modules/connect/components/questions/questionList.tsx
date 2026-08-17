import { useCallback, useEffect, useState } from "react";
import { useAppSelector } from "@/common/hooks/reduxHooks";

import QuestionListSkeleton from "./questionListSkeleton";
import QuestionCard from "./questionCard";
import EmptyQuestionState from "./emptyQuestionState";
import CreatePost from "../post/createPost";
import CreatePostDialog from "../post/createPostDialog";

const QuestionList = () => {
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
          <QuestionListSkeleton />
        ) : (
          <>
            <CreatePost onClick={handleOpenCreatePost} />

            {posts.length === 0 ? (
              <EmptyQuestionState />
            ) : (
              posts.map((post) => (
                <QuestionCard key={post.id} question={post} />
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

export default QuestionList;
