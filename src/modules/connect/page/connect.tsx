import { useEffect } from "react";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { getAllPostsRequest, loadMorePostsRequest } from "../slice";
import { store } from "@/store/store";
import ConnectLayout from "../components/connectLayout";
function Connect() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAllPostsRequest());
  }, [dispatch]);

  useEffect(() => {
    const scrollContainer = document.getElementById("connect-feed-scroll");
    if (!scrollContainer) return;

    const handleScroll = () => {
      const { page, limit, hasMore, loadMoreLoading, loading } =
        store.getState().connect;

      const scrollTop = scrollContainer.scrollTop;
      const clientHeight = scrollContainer.clientHeight;
      const scrollHeight = scrollContainer.scrollHeight;

      const threshold = 250;
      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;
      if (loading || loadMoreLoading || !hasMore) return;

      dispatch(loadMorePostsRequest({ page: page + 1, limit }));
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch]);

  return <ConnectLayout />;
}

export default Connect;
