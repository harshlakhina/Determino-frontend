import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";

const studyRooms = [
  {
    name: "Quant Focus Room",
    category: "SSC CGL · PYQ Practice",
    students: "243 aspirants studying",
    count: "243",
    live: true,
  },
  {
    name: "Reasoning Practice",
    category: "All Topics Discussion",
    students: "178 aspirants studying",
    count: "178",
    live: false,
  },
  {
    name: "Current Affairs Hour",
    category: "Daily News & MCQs",
    students: "126 aspirants studying",
    count: "126",
    live: false,
  },
];

function ActiveStudyRooms() {
  return (
    <section className="rounded-xl border border-[#E7E7EE] bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-[#172033]">
          {STRINGS.connect.activeStudyRooms.title}
        </h2>

        <button className="text-[12px] font-semibold text-[#5746DF]">
          {STRINGS.connect.activeStudyRooms.viewAll}
        </button>
      </div>

      <div className="mt-5 space-y-5">
        {studyRooms.map((room) => (
          <div
            key={room.name}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F5F3FF]">
                {room.live && (
                  <span className="absolute -top-1.5 -left-1 rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[7px] font-bold text-[#16803C]">
                    {STRINGS.connect.activeStudyRooms.liveNow}
                  </span>
                )}

                <Icon
                  icon="solar:satellite-linear"
                  className="text-[20px] text-[#5746DF]"
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-[11px] font-bold text-[#172033]">
                  {room.name}
                </h3>

                <p className="mt-1 truncate text-[10px] text-[#64748B]">
                  {room.category}
                </p>

                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />

                  <span className="text-[9px] font-medium text-[#16803C]">
                    {room.students}
                  </span>
                </div>
              </div>
            </div>

            <span className="shrink-0 rounded-md border border-[#A99DF3] px-3 py-1.5 text-[11px] font-semibold text-[#5746DF]">
              {room.count}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ActiveStudyRooms;
