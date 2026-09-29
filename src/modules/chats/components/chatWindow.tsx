import MessageInput from "./messageInput";

type Message = {
  id: number;
  text: string;
  mine: boolean;
  time: string;
  day: string;
};

const MESSAGES: Message[] = [
  {
    id: 1,
    text: "Hey! Saw your post on static GK. Which book are you using?",
    mine: false,
    time: "6:10 PM",
    day: "Yesterday",
  },
  {
    id: 2,
    text: "Lucent's, mostly. Revising it for the third time now.",
    mine: true,
    time: "6:14 PM",
    day: "Yesterday",
  },
  {
    id: 3,
    text: "That's the one I keep putting off. Any tips for remembering dates?",
    mine: false,
    time: "9:02 AM",
    day: "Today",
  },
  {
    id: 4,
    text: "Also did you attempt yesterday's mock?",
    mine: false,
    time: "9:03 AM",
    day: "Today",
  },
];

function ChatWindow() {
  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-background-primary">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border-light px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 sm:h-9 sm:w-9" />

          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-1.5">
              <p className="truncate text-xs font-bold text-text-primary sm:text-sm">
                Priya Meena
              </p>

              <span className="shrink-0 rounded-full bg-primary-50 px-1.5 py-0.5 text-[9px] font-semibold text-primary-600 sm:text-[10px]">
                SSC CGL
              </span>
            </div>

            <p className="text-[10px] text-green-600 sm:text-[11px]">Online</p>
          </div>
        </div>

        <button
          type="button"
          className="shrink-0 text-[10px] font-semibold text-primary-600 sm:text-xs"
        >
          View profile
        </button>
      </div>

      {/* Messages */}
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2 sm:px-4 sm:py-3">
        {MESSAGES.map((m, i) => (
          <div key={m.id}>
            {MESSAGES[i - 1]?.day !== m.day && (
              <p className="my-2.5 text-center text-[10px] font-semibold text-gray-400 sm:my-3 sm:text-[11px]">
                {m.day}
              </p>
            )}

            <div
              className={`mb-2 flex flex-col ${
                m.mine ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-xl px-3 py-2 text-xs leading-4 sm:max-w-[70%] sm:text-[13px] ${
                  m.mine
                    ? "bg-primary-600 text-white"
                    : "border border-border-light bg-gray-100 text-text-primary"
                }`}
              >
                {m.text}
              </div>

              <span className="mt-0.5 text-[9px] text-gray-400 sm:text-[10px]">
                {m.time}
              </span>
            </div>
          </div>
        ))}
      </div>

      <MessageInput />
    </section>
  );
}

export default ChatWindow;
