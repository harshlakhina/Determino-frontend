import type { DiscoverUser } from "../types";
import DiscoverCard from "./discoverCard";

const DISCOVER_USERS: DiscoverUser[] = [
  {
    id: 1,
    name: "Rohit Sharma",
    initials: "RS",
    exam: "UPSC",
    quote: "Discipline today, dream tomorrow. Let's crack it together!",
    focusedHours: "2.4k",
    isOnline: true,
    isInGroup: true,
  },
  {
    id: 2,
    name: "Priya Verma",
    initials: "PV",
    exam: "SSC CGL",
    quote: "Small progress every day leads to big results.",
    focusedHours: "1.8k",
    isOnline: true,
    isInGroup: false,
  },
  {
    id: 3,
    name: "Arjun Mehta",
    initials: "AM",
    exam: "Bank PO",
    quote: "Consistency beats motivation. Keep showing up!",
    focusedHours: "2.1k",
    isOnline: false,
    isInGroup: true,
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    initials: "SK",
    exam: "UPSC",
    quote: "One focused hour is better than a distracted day.",
    focusedHours: "1.6k",
    isOnline: true,
    isInGroup: false,
  },
  {
    id: 5,
    name: "Aman Gupta",
    initials: "AG",
    exam: "SSC CGL",
    quote: "Study together, stay accountable, grow together.",
    focusedHours: "1.9k",
    isOnline: false,
    isInGroup: true,
  },
  {
    id: 6,
    name: "Neha Singh",
    initials: "NS",
    exam: "Bank PO",
    quote: "Your future self will thank you for today's effort.",
    focusedHours: "2.3k",
    isOnline: true,
    isInGroup: false,
  },
];

function DiscoverList() {
  return (
    <section className="px-4 pb-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {DISCOVER_USERS.map((user) => (
          <DiscoverCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
}

export default DiscoverList;
