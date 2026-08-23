import Card from "./card";

import type { HomeStatsCardProps } from "../types";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";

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

  const { stats } = STRINGS.home;

  const homeStatsCards = [
    {
      id: 1,
      title: stats.todayStudy,
      icon: ICONS.timer,
      value: `${data.todaymin ?? 0} ${stats.minutesUnit}`,
      subtitle: "",
      color: "5746DF",
    },
    {
      id: 2,
      title: stats.studyStreak,
      icon: "solar:fire-bold",
      value: stats.streakValue,
      subtitle: stats.streakSubtitle,
      color: "orange",
    },
    {
      id: 3,
      title: stats.totalHours,
      icon: "solar:clock-circle-bold",
      value: `${data.totalmin ?? 0} ${stats.minutesUnit}`,
      subtitle: "",
      color: "blue",
    },
    {
      id: 4,
      title: stats.rank,
      icon: "solar:crown-bold",
      value: stats.rankValue,
      subtitle: stats.rankSubtitle,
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
