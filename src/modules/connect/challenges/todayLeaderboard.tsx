import { useAppSelector } from "@/common/hooks/reduxHooks";

function TodayLeaderboard() {
  const { getTodayLeaderboardData } = useAppSelector((state) => state.connect);

  const leaderboard = getTodayLeaderboardData?.leaderboard ?? [];
  const myEntry = getTodayLeaderboardData?.myEntry;

  const topUsers = leaderboard.slice(0, 7);

  const isMyEntryInTopUsers = myEntry
    ? topUsers.some((user) => user.userId === myEntry.userId)
    : false;

  const visibleUsers = isMyEntryInTopUsers
    ? topUsers
    : myEntry
      ? [...topUsers, myEntry]
      : topUsers;

  return (
    <section className="rounded-xl border border-[#E3E6F0] bg-white p-4 shadow-[0_5px_16px_rgba(87,70,223,0.05)]">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#1C2033]">
            Today&apos;s leaderboard
          </h2>

          <p className="mt-0.5 text-xs text-[#7C8399]">
            Across the Daily GK Quiz
          </p>
        </div>

        <span className="rounded-full bg-[#F2EEFF] px-2.5 py-1 text-[10px] font-bold text-[#5746DF]">
          LIVE
        </span>
      </div>

      {/* Leaderboard */}
      <div className="mt-3">
        {visibleUsers.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-xs text-[#7C8399]">
              No leaderboard data available yet.
            </p>
          </div>
        ) : (
          visibleUsers.map((user, index) => {
            const isCurrentUser = user.userId === myEntry?.userId;

            const isLastTopUser =
              index === topUsers.length - 1 && !isMyEntryInTopUsers;

            return (
              <div key={user.userId}>
                {/* Separator before current user's rank */}
                {isLastTopUser && myEntry && (
                  <div className="flex items-center gap-2 py-2">
                    <div className="h-px flex-1 bg-[#ECECF5]" />

                    <span className="text-[10px] font-semibold text-[#A0A5B5]">
                      ...
                    </span>

                    <div className="h-px flex-1 bg-[#ECECF5]" />
                  </div>
                )}

                <div
                  className={`flex items-center gap-2.5 py-2.5 ${
                    !isCurrentUser ? "border-b border-[#ECECF5]" : ""
                  } ${isCurrentUser ? "my-1 rounded-lg bg-[#F8F6FF]" : ""}`}
                >
                  {/* Rank */}
                  <span
                    className={`w-5 text-center text-xs font-bold ${
                      user.rank <= 3 ? "text-[#5746DF]" : "text-[#7C8399]"
                    }`}
                  >
                    {user.rank}
                  </span>

                  {/* Avatar */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#725FEF]">
                    <span className="text-xs font-bold text-white">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  {/* Name */}
                  <span className="min-w-0 flex-1 truncate text-xs font-bold text-[#363C4F]">
                    {isCurrentUser ? "You" : user.name}
                  </span>

                  {/* Score */}
                  <span className="text-xs font-semibold text-[#7C8399]">
                    {user.score}/{user.totalQuestions}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* My Rank */}
      {myEntry && (
        <div className="mt-3 border-t border-[#ECECF5] pt-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#7C8399]">Your rank</p>

            <p className="text-xs font-bold text-[#5746DF]">#{myEntry.rank}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default TodayLeaderboard;
