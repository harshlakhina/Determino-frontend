import { Icon } from "@iconify/react";
import RHFTextField from "@/common/form/rhfTextField";

type Conversation = {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
};

const CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    name: "Priya Meena",
    lastMessage: "Also did you attempt yesterday's mock?",
    time: "9:03 AM",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Rohan Kumar",
    lastMessage: "Glad it helped! Let me know if you want the update",
    time: "8:41 PM",
    unread: 0,
    online: false,
  },
  {
    id: 3,
    name: "Sneha Iyer",
    lastMessage: "Are you also appearing for the Bank PO prelims?",
    time: "11:15 AM",
    unread: 1,
    online: true,
  },
  {
    id: 4,
    name: "Vikram Malhotra",
    lastMessage: "Deal. Sundays work for you?",
    time: "7:33 PM",
    unread: 0,
    online: true,
  },
  {
    id: 5,
    name: "Neha Agarwal",
    lastMessage: "Do you have notes on the same topic by any chance?",
    time: "8:46 AM",
    unread: 2,
    online: false,
  },
];

function ChatSidebar() {
  return (
    <aside className="hidden min-h-0 shrink-0 flex-col border-r border-border-light bg-background-primary md:flex md:w-72 lg:w-[300px]">
      <div className="shrink-0 px-4 pt-4">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl font-bold text-text-primary">Messages</h2>

          <RHFTextField
            name="search"
            placeholder="Search messages"
            leftIcon={<Icon icon="lucide:search" className="text-gray-500" />}
            className="rounded-xl border-0 bg-gray-100 py-1.5 pl-9 pr-3 text-sm focus:border-0 focus:ring-0"
          />
        </div>

        <div className="mt-2.5 flex gap-4 border-b border-border-light">
          {["all", "unread"].map((t) => (
            <button
              key={t}
              type="button"
              className="-mb-px border-b-2 pb-1.5 text-xs font-semibold capitalize"
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <ul className="min-h-0 flex-1 overflow-y-auto">
        {CONVERSATIONS.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              className="flex w-full items-center gap-2.5 border-l-4 px-4 py-3 text-left transition"
            >
              <div className="relative h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-primary-400 to-primary-600">
                {c.online && (
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-500" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <p className="truncate text-sm font-semibold text-text-primary">
                    {c.name}
                  </p>

                  <span className="shrink-0 text-[10px] text-gray-400">
                    {c.time}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-1.5">
                  <p
                    className={`truncate text-xs ${
                      c.unread
                        ? "font-semibold text-text-primary"
                        : "text-gray-500"
                    }`}
                  >
                    {c.lastMessage}
                  </p>

                  {c.unread > 0 && (
                    <span className="flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-primary-600 px-1 text-[10px] font-semibold text-white">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </li>
        ))}

        {CONVERSATIONS.length === 0 && (
          <p className="p-5 text-center text-xs text-gray-500">
            No conversations found
          </p>
        )}
      </ul>
    </aside>
  );
}

export default ChatSidebar;
