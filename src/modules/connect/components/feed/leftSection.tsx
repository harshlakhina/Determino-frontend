import { useEffect } from "react";
import ConnectFeed from "./connectFeed";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { getAllPostsRequest } from "../../slice";

function LeftSection() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAllPostsRequest());
  }, []);
  return (
    <div>
      <ConnectFeed />
    </div>
  );
}

export default LeftSection;
