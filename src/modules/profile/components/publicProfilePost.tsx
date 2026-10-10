import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import CaughtUp from "@/common/components/caughtUp";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { store } from "@/store/store";
import {
  getPublicPostsRequest,
  loadMorePublicPostsRequest,
} from "../slice";
import PostCard from "../posts/postCard";
import EmptyPostState from "../posts/emptyPostState";
import PostListSkeleton from "../posts/postListSkeleton";

interface PublicProfilePostProps {
  userId: string;
}

const PublicProfilePost = ({ userId }: PublicProfilePostProps) => {
  const dispatch = useAppDispatch();
  const { publicPosts, publicPostsPagination } = useAppSelector(
    (state) => state.profile,
  );

  const { loading, loadMoreLoading, hasMore } = publicPostsPagination;

  useEffect(() => {
    if (userId) {
      dispatch(getPublicPostsRequest(userId));
    }
  }, [dispatch, userId]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const state = store.getState().profile;
      const { page, limit, hasMore, loading, loadMoreLoading } =
        state.publicPostsPagination;

      if (loading || loadMoreLoading || !hasMore || !userId) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      const threshold = 250;
      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;

      dispatch(
        loadMorePublicPostsRequest({
          userId,
          page: page + 1,
          limit,
        }),
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch, userId]);

  return (
    <div className="w-full min-w-0 space-y-4">
      {publicPosts.length === 0 ? (
        loading ? (
          <PostListSkeleton />
        ) : (
          <EmptyPostState
            title="No posts yet"
            description="This user hasn't shared any posts yet."
          />
        )
      ) : (
        publicPosts.map((post) => <PostCard key={post.id} post={post} />)
      )}

      {loadMoreLoading && (
        <div className="flex w-full items-center justify-center">
          <Icon
            icon={ICONS.loading}
            className="h-6 w-6 animate-spin text-text-primary"
          />
        </div>
      )}

      {!hasMore && publicPosts.length > 0 && (
        <CaughtUp
          title="You're all caught up"
          description="You've reached the end of the posts."
        />
      )}
    </div>
  );
};

export default PublicProfilePost;
