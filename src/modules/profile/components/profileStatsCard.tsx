function ProfileStatsCard() {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border-default bg-background-card sm:grid-cols-4">
      {[
        ["126h", "Total study hours"],
        ["1", "Posts shared"],
        ["1", "Doubts asked"],
        ["12", "PrepMates"],
      ].map(([value, label], index) => (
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
