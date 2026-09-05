import GroupCard from "./groupCard";

const GROUPS = [
  {
    name: "SSC CGL Warriors",
    initials: "SC",
    members: "12.4K",
    online: 42,
    description:
      "Daily doubt-solving, PYQ discussions, and accountability for SSC CGL aspirants.",
    isAdmin: true,
    action: "chat" as const,
    avatarColor: "bg-primary-500",
    memberColors: ["bg-primary-400", "bg-orange-400", "bg-emerald-500"],
  },
  {
    name: "UPSC 2027 Aspirants",
    initials: "UP",
    members: "8.7K",
    online: 18,
    description:
      "Strategy sharing, current affairs discussion, and prelims-mains prep together.",
    action: "join" as const,
    avatarColor: "bg-emerald-500",
    memberColors: ["bg-primary-400", "bg-amber-400", "bg-primary-400"],
  },
  {
    name: "Banking Prep",
    initials: "BP",
    members: "6.1K",
    online: 9,
    description:
      "IBPS, SBI PO/Clerk prep — reasoning tricks, quant shortcuts, mock discussions.",
    action: "join" as const,
    avatarColor: "bg-orange-400",
    memberColors: ["bg-orange-400"],
  },
];

function GroupsGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {GROUPS.map((group) => (
        <GroupCard key={group.name} {...group} />
      ))}
    </div>
  );
}

export default GroupsGrid;
