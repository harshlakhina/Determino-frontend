import { useEffect, useState } from "react";
import QuestionListSkeleton from "./questionListSkeleton";
import QuestionCard from "./questionCard";
import EmptyQuestionState from "./emptyQuestionState";
import CreatePost from "../post/createPost";
import CreatePostDialog from "../post/createPostDialog";
import { dummyQuestions } from "../../data";

const SKELETON_DELAY = 2000;

// Change to false to see the questions
const SHOW_EMPTY_STATE = false;

const QuestionList = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, SKELETON_DELAY);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const handleOpenCreatePost = () => {
    setIsCreatePostOpen(true);
  };

  const handleCloseCreatePost = () => {
    setIsCreatePostOpen(false);
  };

  return (
    <>
      <div className="space-y-4">
        {isLoading ? (
          <QuestionListSkeleton />
        ) : (
          <>
            <CreatePost onClick={handleOpenCreatePost} />

            {SHOW_EMPTY_STATE || dummyQuestions.length === 0 ? (
              <EmptyQuestionState />
            ) : (
              dummyQuestions.map((question) => (
                <QuestionCard key={question.id} question={question} />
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
