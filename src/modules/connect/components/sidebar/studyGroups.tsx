import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";
import { studyGroupsData } from "../../utils";

function StudyGroups() {
  const { studyGroups } = STRINGS.connect;

  return (
    <section className="rounded-xl border border-border-default bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-text-primary">
          {studyGroups.title}
        </h2>

        <button className="text-[12px] font-semibold text-primary-600">
          {studyGroups.viewAll}
        </button>
      </div>

      <div className="mt-5 space-y-5">
        {studyGroupsData.map((group) => (
          <div
            key={group.name}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                <Icon
                  icon={ICONS.usersGroup}
                  className="text-[21px] text-primary-600"
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-[12px] font-bold text-text-primary">
                  {group.name}
                </h3>

                <p className="mt-1 text-[11px] text-text-secondary">
                  {group.members}
                </p>

                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-success-600" />

                  <span className="text-[10px] font-medium text-success-700">
                    {studyGroups.activeNow}
                  </span>
                </div>
              </div>
            </div>

            <button className="shrink-0 rounded-lg border border-primary-300 px-4 py-2 text-[11px] font-semibold text-primary-600 hover:bg-primary-50">
              {studyGroups.join}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StudyGroups;
