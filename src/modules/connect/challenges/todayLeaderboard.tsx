import { Icon } from "@iconify/react";

const leaderboard = [
  {
    rank: 1,
    name: "Rohit Kumar",
    score: "1,240",
    avatar: "bg-[#725FEF]",
  },
  {
    rank: 2,
    name: "Priya Sharma",
    score: "1,180",
    avatar: "bg-[#F06A63]",
  },
  {
    rank: 3,
    name: "Mehak Joshi",
    score: "1,065",
    avatar: "bg-[#48BF7F]",
  },
  {
    rank: 4,
    name: "Arjun Nair",
    score: "980",
    avatar: "bg-[#48BF7F]",
  },
  {
    rank: 5,
    name: "You",
    score: "915",
    avatar: "bg-[#725FEF]",
    currentUser: true,
  },
];

function TodayLeaderboard() {
  return (
    <section className="rounded-xl border border-[#E3E6F0] bg-white p-4 shadow-[0_5px_16px_rgba(87,70,223,0.05)]">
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

      <div className="mt-3">
        {leaderboard.map((user) => (
          <div
            key={user.rank}
            className={`flex items-center gap-2.5 py-2.5 ${
              user.rank !== 5 ? "border-b border-[#ECECF5]" : ""
            } ${
              user.currentUser
                ? "my-1 rounded-lg bg-[#F8F6FF] px-2"
                : ""
            }`}
          >
            <span className="w-4 text-center text-xs font-bold text-[#7C8399]">
              {user.rank}
            </span>

            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${user.avatar}`}
            >
              <span className="text-xs font-bold text-white">
                {user.name.charAt(0)}
              </span>
            </div>

            <span className="min-w-0 flex-1 truncate text-xs font-bold text-[#363C4F]">
              {user.name}
            </span>

            <span className="text-xs font-semibold text-[#7C8399]">
              {user.score}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2 border-t border-[#ECECF5] pt-3">
        <p className="text-xs text-[#7C8399]">
          Complete today&apos;s quiz to appear on the board.
        </p>
      </div>
    </section>
  );
}

export default TodayLeaderboard;