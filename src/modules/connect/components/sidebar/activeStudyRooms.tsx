import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";
import { studyRoomsData } from "../../utils";

function ActiveStudyRooms() {
  return (
    <section className="rounded-xl border border-border-default bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-text-primary">
          {STRINGS.connect.activeStudyRooms.title}
        </h2>

        <button className="text-[12px] font-semibold text-primary-600">
          {STRINGS.connect.activeStudyRooms.viewAll}
        </button>
      </div>

      <div className="mt-5 space-y-5">
        {studyRoomsData.map((room) => (
          <div
            key={room.name}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                {room.live && (
                  <span className="absolute -top-1.5 -left-1 rounded bg-success-50 px-1.5 py-0.5 text-[7px] font-bold text-success-700">
                    {STRINGS.connect.activeStudyRooms.liveNow}
                  </span>
                )}

                <Icon
                  icon={ICONS.satellite}
                  className="text-[20px] text-primary-600"
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-[11px] font-bold text-text-primary">
                  {room.name}
                </h3>

                <p className="mt-1 truncate text-[10px] text-text-secondary">
                  {room.category}
                </p>

                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-success-600" />

                  <span className="text-[9px] font-medium text-success-700">
                    {room.students}
                  </span>
                </div>
              </div>
            </div>

            <span className="shrink-0 rounded-md border border-primary-300 px-3 py-1.5 text-[11px] font-semibold text-primary-600">
              {room.count}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ActiveStudyRooms;
