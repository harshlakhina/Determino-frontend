import { useEffect } from "react";

import { socket } from "@/common/socket/socket";
import { useAppSelector } from "./reduxHooks";

export function useChatSocket() {
  const accessToken = useAppSelector((state) => state.auth.user?.accessToken);

  useEffect(() => {
    if (!accessToken) {
      return;
    }

    socket.auth = {
      token: accessToken,
    };

    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, [accessToken]);
}
