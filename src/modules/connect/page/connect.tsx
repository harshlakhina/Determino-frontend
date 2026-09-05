import { useEffect, useState } from "react";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { STRINGS } from "@/common/constants/string";
import {
  getAllGroupsRequest,
  getAllPostsRequest,
  getAllQuestionsRequest,
  loadMorePostsRequest,
  loadMoreQuestionsRequest,
} from "../slice";
import { store } from "@/store/store";
import ConnectLayout from "../components/connectLayout";

function Connect() {
  const dispatch = useAppDispatch();

  const [activeMainTab, setActiveMainTab] = useState<string>(
    STRINGS.connect.tabs.posts,
  );

  // Initial API call based on active tab
  useEffect(() => {
    if (activeMainTab === STRINGS.connect.tabs.posts) {
      dispatch(getAllPostsRequest());
      return;
    }

    if (activeMainTab === STRINGS.connect.tabs.questions) {
      dispatch(getAllQuestionsRequest());
    }

    if (activeMainTab === STRINGS.connect.tabs.groups) {
      dispatch(getAllGroupsRequest());
    }
  }, [dispatch, activeMainTab]);

  // Infinite scroll
  useEffect(() => {
    const scrollContainer = document.getElementById("connect-feed-scroll");

    if (!scrollContainer) return;

    const handleScroll = () => {
      const state = store.getState().connect;

      const { scrollTop, clientHeight, scrollHeight } = scrollContainer;

      const threshold = 250;

      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;

      // Posts pagination
      if (activeMainTab === STRINGS.connect.tabs.posts) {
        const { page, limit, hasMore, loading, loadMoreLoading } =
          state.postsPagination;

        if (loading || loadMoreLoading || !hasMore) return;

        dispatch(
          loadMorePostsRequest({
            page: page + 1,
            limit,
          }),
        );

        return;
      }

      // Questions pagination
      if (activeMainTab === STRINGS.connect.tabs.questions) {
        const { page, limit, hasMore, loading, loadMoreLoading } =
          state.questionsPagination;

        if (loading || loadMoreLoading || !hasMore) return;

        dispatch(
          loadMoreQuestionsRequest({
            page: page + 1,
            limit,
          }),
        );
      }
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch, activeMainTab]);

  return (
    <ConnectLayout
      activeMainTab={activeMainTab}
      setActiveMainTab={setActiveMainTab}
    />
  );
}

export default Connect;
