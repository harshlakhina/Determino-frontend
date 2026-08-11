import { Icon } from "@iconify/react";

const studyGroups = [
  {
    name: "SSC CGL Warriors",
    members: "12.4K Members",
  },
  {
    name: "UPSC 2027 Aspirants",
    members: "8.7K Members",
  },
  {
    name: "Banking Preparation",
    members: "6.1K Members",
  },
];

function StudyGroups() {
  return (
    <section className="rounded-xl border border-[#E7E7EE] bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-[#172033]">
          Study Groups
        </h2>

        <button className="text-[12px] font-semibold text-[#5746DF]">
          View All
        </button>
      </div>

      <div className="mt-5 space-y-5">
        {studyGroups.map((group) => (
          <div
            key={group.name}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F5F3FF]">
                <Icon
                  icon="solar:users-group-rounded-bold"
                  className="text-[21px] text-[#5746DF]"
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-[12px] font-bold text-[#172033]">
                  {group.name}
                </h3>

                <p className="mt-1 text-[11px] text-[#64748B]">
                  {group.members}
                </p>

                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />

                  <span className="text-[10px] font-medium text-[#16803C]">
                    Active now
                  </span>
                </div>
              </div>
            </div>

            <button className="shrink-0 rounded-lg border border-[#A99DF3] px-4 py-2 text-[11px] font-semibold text-[#5746DF] hover:bg-[#F5F3FF]">
              Join
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StudyGroups;