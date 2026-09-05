import type { GroupCardProps } from "../types";

function GroupCard({ group }: GroupCardProps) {
  const initials = group.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isAdmin = group.myRole === "ADMIN";

  return (
    <div className="rounded-[16px] border border-neutral-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-500 text-sm font-bold text-white">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[15px] font-bold text-text-primary">
              {group.name}
            </h3>

            {isAdmin && (
              <span className="shrink-0 text-[11px] font-semibold text-primary-600">
                Admin
              </span>
            )}
          </div>

          <p className="mt-1 text-[12px] text-text-secondary">
            {group.memberCount} {group.memberCount === 1 ? "member" : "members"}
          </p>
        </div>
      </div>

      {group.description && (
        <p className="mt-3 line-clamp-2 text-[13px] leading-5 text-text-secondary">
          {group.description}
        </p>
      )}

      <div className="mt-4">
        {group.isJoined ? (
          <button
            type="button"
            className="w-full rounded-[10px] bg-primary-500 px-4 py-2 text-[13px] font-semibold text-white"
          >
            Open Group
          </button>
        ) : (
          <button
            type="button"
            className="w-full rounded-[10px] border border-primary-500 px-4 py-2 text-[13px] font-semibold text-primary-500"
          >
            Join Group
          </button>
        )}
      </div>
    </div>
  );
}

export default GroupCard;
