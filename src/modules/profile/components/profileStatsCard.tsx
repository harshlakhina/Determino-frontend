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
      mobileLabel: "Study hours",
    },
    { value: stats.totalPosts, label: "Posts shared", mobileLabel: "Posts" },
    { value: stats.totalDoubts, label: "Doubts asked", mobileLabel: "Doubts" },
    {
      value: stats.totalPrepMates,
      label: "PrepMates",
      mobileLabel: "PrepMates",
    },
  ];

  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border-default bg-background-card sm:grid-cols-4">
      {statsData.map(({ value, label, mobileLabel }, index) => (
        <div
          key={label}
          className={`border-border-default px-2 py-4 text-center sm:border-r sm:px-3 sm:py-4 ${
            index % 2 === 0 ? "border-r" : ""
          } ${index > 1 ? "border-t sm:border-t-0" : ""}`}
        >
          <p className="text-xl font-bold text-primary-600">{value}</p>

          <p className="mt-0.5 text-xs text-text-secondary">
            <span className="lg:hidden">{mobileLabel}</span>
            <span className="hidden lg:inline">{label}</span>
          </p>
        </div>
      ))}
    </div>
  );
}

export default ProfileStatsCard;
