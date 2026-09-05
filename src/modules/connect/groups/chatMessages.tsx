import ChatMessage from "./chatMessage";

const messages = [
  {
    id: 1,
    sender: "Amit Sharma",
    initials: "AS",
    message:
      "Has anyone started preparing for Polity? I am planning to start with Laxmikanth this week.",
    time: "10:24 AM",
    avatarColor: "#4FC487",
  },
  {
    id: 2,
    sender: "Rahul Kumar",
    initials: "RK",
    message:
      "Yes bro. I have completed Fundamental Rights and DPSP. Planning to revise them tomorrow.",
    time: "10:31 AM",
    avatarColor: "#F2B24F",
  },
  {
    id: 3,
    isOwn: true,
    message:
      "Nice! I am starting today. We can discuss important articles here once we complete each chapter.",
    time: "10:35 AM",
  },
  {
    id: 4,
    sender: "Priya Singh",
    initials: "PS",
    message: "Can someone share a good resource for current affairs?",
    time: "10:42 AM",
    avatarColor: "#F05F5F",
  },
  {
    id: 5,
    sender: "Priya Singh",
    initials: "PS",
    message: "Can someone share a good resource for current affairs?",
    time: "10:42 AM",
    avatarColor: "#F05F5F",
  },
  {
    id: 6,
    sender: "Priya Singh",
    initials: "PS",
    message: "Can someone share a good resource for current affairs?",
    time: "10:42 AM",
    avatarColor: "#F05F5F",
  },
  {
    id: 7,
    sender: "Priya Singh",
    initials: "PS",
    message: "Can someone share a good resource for current affairs?",
    time: "10:42 AM",
    avatarColor: "#F05F5F",
  },
  {
    id: 8,
    sender: "Priya Singh",
    initials: "PS",
    message: "Can someone share a good resource for current affairs?",
    time: "10:42 AM",
    avatarColor: "#F05F5F",
  },
];

function ChatMessages() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-neutral-100 px-3 py-4 sm:px-5 lg:px-8">
      <div className="flex w-full flex-col gap-4">
        {/* Date */}
        <div className="flex justify-center">
          <span className="rounded-full bg-white px-3 py-1 text-[10px] font-medium text-text-secondary shadow-sm">
            Today
          </span>
        </div>

        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            sender={message.sender}
            initials={message.initials}
            message={message.message}
            time={message.time}
            isOwn={message.isOwn}
            avatarColor={message.avatarColor}
          />
        ))}
      </div>
    </div>
  );
}

export default ChatMessages;
