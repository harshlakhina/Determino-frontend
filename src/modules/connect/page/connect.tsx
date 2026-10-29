import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { STRINGS } from "@/common/constants/string";
import {
  getAllGroupsRequest,
  getAllPostsRequest,
  getAllQuestionsRequest,
  getTrendingGroupsRequest,
  getTrendingTopicsRequest,
  loadMoreGroupsRequest,
  loadMorePostsRequest,
  loadMoreQuestionsRequest,
} from "../slice";
import { store } from "@/store/store";
import ConnectLayout from "../components/connectLayout";
import type { GroupTab } from "../types";

function Connect() {
  const dispatch = useAppDispatch();

  const [searchParams, setSearchParams] = useSearchParams();

  const tabFromUrl = searchParams.get("tab");

  const [activeMainTab, setActiveMainTab] = useState<string>(
    tabFromUrl || STRINGS.connect.tabs.posts,
  );
  const [groupsActiveTab, setGroupActiveTab] = useState<GroupTab>("my_groups");

  const handleMainTabChange = (tab: string) => {
    setActiveMainTab(tab);

    setSearchParams({ tab }, { replace: true });
  };

  const handleGroupTabChange = (tab: GroupTab) => {
    setGroupActiveTab(tab);
  };

  useEffect(() => {
    if (!tabFromUrl) {
      setSearchParams({ tab: STRINGS.connect.tabs.posts }, { replace: true });
    }
  }, [tabFromUrl, setSearchParams]);

  // Sync active tab with URL
  useEffect(() => {
    if (tabFromUrl && tabFromUrl !== activeMainTab) {
      setActiveMainTab(tabFromUrl);
    }
  }, [tabFromUrl, activeMainTab]);

  // Initial API call based on active tab
  useEffect(() => {
    if (activeMainTab === STRINGS.connect.tabs.posts) {
      dispatch(getAllPostsRequest());
      return;
    }

    if (activeMainTab === STRINGS.connect.tabs.questions) {
      dispatch(getAllQuestionsRequest());
    }

    // if (activeMainTab === STRINGS.connect.tabs.groups) {
    //   dispatch(getAllGroupsRequest({ groupsActiveTab }));
    // }
  }, [dispatch, activeMainTab, groupsActiveTab]);

  // Infinite scroll
  useEffect(() => {
    const scrollContainer = document.getElementById("connect-feed-scroll");

    const handleScroll = () => {
      const state = store.getState().connect;
      const threshold = 250;

      let reachedBottom = false;

      // On mobile / tablet, scroll occurs on window
      if (window.innerWidth < 1024) {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const clientHeight = window.innerHeight;
        const scrollHeight = document.documentElement.scrollHeight;

        reachedBottom = scrollTop + clientHeight >= scrollHeight - threshold;
      } else if (scrollContainer) {
        // On desktop, scroll occurs inside #connect-feed-scroll
        const { scrollTop, clientHeight, scrollHeight } = scrollContainer;

        reachedBottom = scrollTop + clientHeight >= scrollHeight - threshold;
      }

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

      // Groups pagination
      if (activeMainTab === STRINGS.connect.tabs.groups) {
        const { page, limit, hasMore, loading, loadMoreLoading } =
          state.groupsPagination;

        if (loading || loadMoreLoading || !hasMore) return;

        dispatch(
          loadMoreGroupsRequest({
            page: page + 1,
            limit,
            groupsActiveTab,
          }),
        );
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    scrollContainer?.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      scrollContainer?.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch, activeMainTab]);

  useEffect(() => {
    if (activeMainTab === STRINGS.connect.tabs.posts) {
      dispatch(getTrendingTopicsRequest());
      dispatch(getTrendingGroupsRequest());
    }
  }, [activeMainTab]);

  return (
    <ConnectLayout
      activeMainTab={activeMainTab}
      setActiveMainTab={handleMainTabChange}
      groupsActiveTab={groupsActiveTab}
      setGroupActiveTab={handleGroupTabChange}
    />
  );
}

export default Connect;
