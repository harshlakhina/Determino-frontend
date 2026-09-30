import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { getAllFriendsRequest } from "@/modules/profile/slice";
import { useEffect } from "react";

export function useFriends() {
  const dispatch = useAppDispatch();
  const {
    friendsLoading,
    friends,
    friendsHasMore,
    friendsLoadingMore,
    friendsNextCursor,
  } = useAppSelector((state) => state.profile);

  useEffect(() => {
    dispatch(
      getAllFriendsRequest({
        limit: 8,
      }),
    );
  }, [dispatch]);

  const handleLoadMoreFriends = () => {
    if (!friendsHasMore || friendsLoadingMore || !friendsNextCursor) {
      return;
    }

    dispatch(
      getAllFriendsRequest({
        limit: 8,
        lastActivityAt: friendsNextCursor.lastActivityAt,
        conversationId: friendsNextCursor.conversationId,
      }),
    );
  };
  
  return {
    friendsLoading,
    friends,
    friendsHasMore,
    friendsLoadingMore,
    friendsNextCursor,
    handleLoadMoreFriends,
  };
}
