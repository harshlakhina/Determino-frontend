import { Icon } from "@iconify/react";

import Dialog from "@/common/components/dialog";

interface PrepMateRequest {
  id: number;
  name: string;
  initials: string;
  exam: string;
  time: string;
  message: string;
}

const REQUESTS: PrepMateRequest[] = [
  {
    id: 1,
    name: "Neha Singh",
    initials: "NS",
    exam: "Banking Aspirant · IBPS PO",
    time: "12 min ago",
    message:
      "Preparing for the same exam cycle. Would be great to share useful resources and stay accountable.",
  },
  {
    id: 2,
    name: "Siddharth Rao",
    initials: "SR",
    exam: "UPSC Aspirant · Prelims",
    time: "1h ago",
    message:
      "Saw your study updates. I’m looking to build a focused circle for consistent preparation.",
  },
  {
    id: 3,
    name: "Arjun Kumar",
    initials: "AK",
    exam: "SSC Aspirant · CGL 2026",
    time: "Yesterday",
    message:
      "Would like to join your study network and exchange mock-test strategies.",
  },
  {
    id: 4,
    name: "Priya Meena",
    initials: "PM",
    exam: "SSC Aspirant · CGL 2026",
    time: "Yesterday",
    message:
      "Looking for a consistent study partner to share resources and stay accountable.",
  },
  {
    id: 5,
    name: "Rahul Sharma",
    initials: "RS",
    exam: "Banking Aspirant · SBI PO",
    time: "2d ago",
    message:
      "Would love to connect and discuss preparation strategies and mock tests.",
  },
  {
    id: 6,
    name: "Riya Kapoor",
    initials: "RK",
    exam: "SSC Aspirant · CHSL 2026",
    time: "2d ago",
    message:
      "Preparing for the upcoming exam and would love to exchange useful notes.",
  },
];

interface PrepMateRequestsDialogProps {
  open: boolean;
  onClose: () => void;
}

function PrepMateRequestsDialog({
  open,
  onClose,
}: PrepMateRequestsDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} cls="sm:max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-light px-5 py-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            PrepMate requests
          </h2>

          <p className="mt-0.5 text-sm text-text-secondary">
            People who want to prepare alongside you.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-600">
            {REQUESTS.length}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary hover:bg-background-secondary"
          >
            <Icon icon="solar:close-linear" className="text-xl" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 border-b border-border-light bg-background-secondary px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-tertiary">
          {REQUESTS.length} people want to be your PrepMate
        </p>

        <div className="relative w-full sm:w-64">
          <Icon
            icon="solar:magnifer-linear"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-text-tertiary"
          />

          <input
            type="text"
            placeholder="Search requests"
            className="h-11 w-full rounded-xl border border-primary-600 bg-background-card pl-10 pr-3 text-sm text-text-primary outline-none placeholder:text-text-tertiary"
          />
        </div>
      </div>

      {/* Requests */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5">
        {REQUESTS.map((request) => (
          <div
            key={request.id}
            className="flex flex-col gap-3 border-b border-border-light py-5 last:border-b-0 lg:flex-row lg:items-center"
          >
            {/* Avatar */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-600">
              {request.initials}
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-text-primary">
                  {request.name}
                </h3>

                <span className="text-xs text-text-tertiary">
                  {request.time}
                </span>
              </div>

              <p className="mt-0.5 text-sm text-text-secondary">
                {request.exam}
              </p>

              <p className="mt-1.5 max-w-xl text-sm leading-5 text-text-secondary">
                {request.message}
              </p>
            </div>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-2 lg:ml-3">
              <button
                type="button"
                className="whitespace-nowrap rounded-lg bg-primary-600 px-3 py-2 text-xs font-semibold text-white hover:bg-primary-700"
              >
                Accept PrepMate
              </button>

              <button
                type="button"
                className="whitespace-nowrap rounded-lg border border-border-default bg-background-card px-3 py-2 text-xs font-semibold text-text-secondary hover:bg-background-secondary"
              >
                Not now
              </button>

              <button
                type="button"
                className="whitespace-nowrap px-1 py-2 text-xs font-semibold text-primary-600 hover:text-primary-700"
              >
                View profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </Dialog>
  );
}

export default PrepMateRequestsDialog;
