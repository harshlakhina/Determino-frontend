import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { ICONS } from "../constants/icons";

function CurrentTime() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="text-md flex items-center gap-2 text-text-secondary">
      <Icon icon={ICONS.moon} />
      {currentTime}
    </span>
  );
}

export default CurrentTime;
