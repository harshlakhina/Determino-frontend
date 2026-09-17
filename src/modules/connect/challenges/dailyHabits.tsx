import { Icon } from "@iconify/react";

const habits = [
  {
    title: "30 Minutes of Focused Study",
    description: "Resets daily · Tracked from your Study Room sessions",
    icon: "solar:notebook-minimalistic-linear",
    progress: 60,
    current: "18 min",
    target: "of 30",
    type: "progress",
  },
  {
    title: "Answer 3 Questions Today",
    description: "Resets daily · Any question category counts",
    icon: "solar:checklist-minimalistic-linear",
    progress: 100,
    current: "3 answered",
    target: "of 3",
    type: "done",
  },
  {
    title: "Help Someone in Questions",
    description: "Resets weekly · Submit an answer that gets accepted",
    icon: "solar:heart-linear",
    progress: 0,
    current: "Not started",
    target: "of 1",
    type: "join",
  },
];

function DailyHabits() {
  return (
    <section>
      <div className="mb-3">
        <h2 className="text-lg font-bold text-[#1C2033]">
          Daily habits
        </h2>

        <p className="mt-1 text-sm text-[#7C8399]">
          Small, repeatable goals that fit around your preparation.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E3E6F0] bg-white shadow-[0_5px_16px_rgba(87,70,223,0.05)]">
        {habits.map((habit, index) => (
          <div
            key={habit.title}
            className={`relative flex items-center gap-4 px-4 py-4 ${
              index !== habits.length - 1
                ? "border-b border-[#ECECF5]"
                : ""
            }`}
          >
            {/* Status indicator */}
            <div
              className={`absolute left-0 top-4 h-14 w-[3px] rounded-r ${
                habit.type === "done"
                  ? "bg-[#22C55E]"
                  : habit.type === "join"
                    ? "bg-[#14B8A6]"
                    : "bg-[#5746DF]"
              }`}
            />

            {/* Icon */}
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                habit.type === "done"
                  ? "bg-[#ECFDF5] text-[#22C55E]"
                  : habit.type === "join"
                    ? "bg-[#E8FAF5] text-[#14B8A6]"
                    : "bg-[#F2EEFF] text-[#5746DF]"
              }`}
            >
              <Icon icon={habit.icon} className="text-xl" />
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-bold text-[#1C2033]">
                {habit.title}
              </h3>

              <p className="mt-1 truncate text-xs text-[#7C8399]">
                {habit.description}
              </p>
            </div>

            {/* Progress */}
            <div className="hidden w-48 shrink-0 md:block">
              <div className="h-1.5 overflow-hidden rounded-full bg-[#E7E9F3]">
                <div
                  className={`h-full rounded-full ${
                    habit.type === "done"
                      ? "bg-[#22C55E]"
                      : "bg-[#5746DF]"
                  }`}
                  style={{
                    width: `${habit.progress}%`,
                  }}
                />
              </div>

              <div className="mt-1.5 flex justify-between text-xs font-semibold">
                <span
                  className={
                    habit.type === "done"
                      ? "text-[#22C55E]"
                      : habit.type === "join"
                        ? "text-[#A7AEC2]"
                        : "text-[#5746DF]"
                  }
                >
                  {habit.current}
                </span>

                <span className="text-[#7C8399]">
                  {habit.target}
                </span>
              </div>
            </div>

            {/* Action */}
            {habit.type === "progress" && (
              <button className="shrink-0 rounded-lg bg-[#5746DF] px-4 py-2.5 text-xs font-bold text-white">
                In progress
              </button>
            )}

            {habit.type === "done" && (
              <button className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#22C55E] px-4 py-2.5 text-xs font-bold text-white">
                <Icon
                  icon="solar:check-circle-bold"
                  className="text-sm"
                />
                Done today
              </button>
            )}

            {habit.type === "join" && (
              <button className="shrink-0 rounded-lg border border-[#5746DF] px-4 py-2.5 text-xs font-semibold text-[#5746DF] transition hover:bg-[#F5F3FF]">
                Join
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default DailyHabits;