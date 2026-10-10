import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import CaughtUp from "@/common/components/caughtUp";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { store } from "@/store/store";
import { getAllPostsRequest, loadMorePostsRequest } from "../slice";

import EmptyPostState from "./emptyPostState";
import PostCard from "./postCard";
import PostListSkeleton from "./postListSkeleton";

const ProfileMyPost = () => {
  const dispatch = useAppDispatch();
  const { posts, postsPagination } = useAppSelector((state) => state.profile);

  const { loading, loadMoreLoading, hasMore } = postsPagination;

  useEffect(() => {
    dispatch(getAllPostsRequest());
  }, [dispatch]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const state = store.getState().profile;
      const { page, limit, hasMore, loading, loadMoreLoading } =
        state.postsPagination;

      if (loading || loadMoreLoading || !hasMore) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      const threshold = 250;
      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;

      dispatch(
        loadMorePostsRequest({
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
      {posts.length === 0 ? (
        loading ? (
          <PostListSkeleton />
        ) : (
          <EmptyPostState />
        )
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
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
  );
};

export default ProfileMyPost;
