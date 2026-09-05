interface GroupCardProps {
  name: string;
  initials: string;
  members: string;
  online: number;
  description: string;
  isAdmin?: boolean;
  action?: "join" | "chat";
  avatarColor?: string;
}

function GroupCard({
  name,
  initials,
  members,
  online,
  description,
  isAdmin = false,
  action = "join",
  avatarColor = "bg-primary-500",
}: GroupCardProps) {
  return (
    <article className="flex min-h-[190px] flex-col rounded-xl border border-neutral-200 bg-white p-4">
      {/* Header */}
      <div className="flex items-start gap-3">
        {/* Group avatar */}
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${avatarColor}`}
        >
          <span className="text-lg font-bold text-white">{initials}</span>
        </div>

        {/* Group details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-[16px] font-semibold leading-5 text-neutral-900">
              {name}
            </h3>

            {isAdmin && (
              <span className="rounded-full bg-warning-50 px-2 py-0.5 text-[10px] font-semibold leading-4 text-warning-600">
                ADMIN
              </span>
            )}

            <span className="flex items-center gap-1 text-[12px] font-medium text-success-600">
              <span className="h-1.5 w-1.5 rounded-full bg-success-500" />
              {online} online
            </span>
          </div>

          <p className="mt-0.5 text-[13px] text-neutral-500">
            {members} members
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="mt-3 line-clamp-2 text-[14px] leading-5 text-neutral-600">
        {description}
      </p>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between pt-4">
        {/* Action */}
        <button
          type="button"
          className={[
            "h-8 rounded-lg px-4",
            "text-[13px] font-semibold",
            "transition-colors",
            action === "chat"
              ? "bg-primary-600 text-white hover:bg-primary-700"
              : "border border-primary-600 bg-white text-primary-600 hover:bg-primary-50",
          ].join(" ")}
        >
          {action === "chat" ? "Open Chat" : "Join"}
        </button>
      </div>
    </article>
  );
}

export default GroupCard;
