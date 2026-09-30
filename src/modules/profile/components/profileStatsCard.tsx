import type { ProfileStatsCardProps } from "../types";

function ProfileStatsCard(profile: ProfileStatsCardProps) {
  const { stats } = profile.profile;

  const totalStudyHours = Math.floor(stats.totalStudyMinutes / 60);
  const remainingMinutes = stats.totalStudyMinutes % 60;

  const studyTime =
    totalStudyHours > 0 ? `${totalStudyHours}h` : `${remainingMinutes}m`;

  const statsData = [
    {
      value: studyTime,
      label: "Total study hours",
    },
    {
      value: stats.totalPosts,
      label: "Posts shared",
    },
    {
      value: stats.totalDoubts,
      label: "Doubts asked",
    },
    {
      value: stats.totalPrepMates,
      label: "PrepMates",
    },
  ];

  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border-default bg-background-card sm:grid-cols-4">
      {statsData.map(({ value, label }, index) => (
        <div
          key={label}
          className={`border-r border-border-default px-2 py-3 text-center sm:px-3 sm:py-4 ${
            index > 1 ? "border-t sm:border-t-0" : ""
          }`}
        >
          <p className="text-lg font-bold text-primary-600 sm:text-xl">
            {value}
          </p>

          <p className="mt-0.5 text-[11px] text-text-secondary sm:text-xs">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ProfileStatsCard;
