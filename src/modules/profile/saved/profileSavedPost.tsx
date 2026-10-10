import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import CaughtUp from "@/common/components/caughtUp";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { store } from "@/store/store";
import { getSavedPostsRequest, loadMoreSavedPostsRequest } from "../slice";
import PostCard from "../posts/postCard";
import EmptyPostState from "../posts/emptyPostState";
import PostListSkeleton from "../posts/postListSkeleton";

const ProfileSavedPost = () => {
  const dispatch = useAppDispatch();
  const { savedPosts, savedPostsPagination } = useAppSelector(
    (state) => state.profile,
  );

  const { loading, loadMoreLoading, hasMore } = savedPostsPagination;

  useEffect(() => {
    dispatch(getSavedPostsRequest());
  }, [dispatch]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const state = store.getState().profile;
      const { page, limit, hasMore, loading, loadMoreLoading } =
        state.savedPostsPagination;

      if (loading || loadMoreLoading || !hasMore) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      const threshold = 250;
      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;

      dispatch(
        loadMoreSavedPostsRequest({
          page: page + 1,
          limit,
        }),
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch]);

  return (
    <div className="w-full min-w-0 space-y-4">
      {savedPosts.length === 0 ? (
        loading ? (
          <PostListSkeleton />
        ) : (
          <EmptyPostState
            title="No saved posts yet"
            description="You haven't saved any posts yet. Bookmark helpful posts to find them here."
          />
        )
      ) : (
        savedPosts.map((post) => <PostCard key={post.id} post={post} />)
      )}

      {loadMoreLoading && (
        <div className="flex w-full items-center justify-center">
          <Icon
            icon={ICONS.loading}
            className="h-6 w-6 animate-spin text-text-primary"
          />
        </div>
      )}

      {!hasMore && savedPosts.length > 0 && (
        <CaughtUp
          title="You're all caught up"
          description="You've reached the end of your saved posts."
        />
      )}
    </div>
  );
};

export default ProfileSavedPost;
