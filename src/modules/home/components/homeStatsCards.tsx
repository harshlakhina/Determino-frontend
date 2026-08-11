import Card from "./card";

import type { HomeStatsCardProps } from "../types";
import { ICONS } from "@/common/constants/icons";

function HomeStastsCard({ data, isLoading }: HomeStatsCardProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 w-full animate-pulse rounded-2xl bg-gray-200"
          />
        ))}
      </div>
    );
  }

  if (!data) return null;

  const homeStatsCards = [
    {
      id: 1,
      title: "Today's Study",
      icon: ICONS.timer,
      value: `${data.todaymin ?? 0} min`,
      subtitle: "",
      color: "5746DF",
    },
    {
      id: 2,
      title: "Study Streak",
      icon: "solar:fire-bold",
      value: "12 Days",
      subtitle: "Keep it up! 🔥",
      color: "orange",
    },
    {
      id: 3,
      title: "Total Hours",
      icon: "solar:clock-circle-bold",
      value: `${data.totalmin ?? 0} min`,
      subtitle: "",
      color: "blue",
    },
    {
      id: 4,
      title: "Rank",
      icon: "solar:crown-bold",
      value: "#142",
      subtitle: "In your league",
      color: "purple",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 pt-10 sm:grid-cols-2 lg:grid-cols-4">
      {homeStatsCards.map((card) => (
        <Card key={card.id} card={card} />
      ))}
    </div>
  );
}

export default HomeStastsCard;
