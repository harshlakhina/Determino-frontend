import { Icon } from "@iconify/react";

import Dialog from "@/common/components/dialog";

const PREP_MATES = [
  {
    id: 1,
    name: "Riya Kapoor",
    initials: "RK",
    exam: "SSC Aspirant · CGL 2026",
    info: "Revision partner · 3 shared questions",
  },
  {
    id: 2,
    name: "Priya Meena",
    initials: "PM",
    exam: "SSC Aspirant · CGL 2026",
    info: "2 shared questions · 1 shared resource",
  },
  {
    id: 3,
    name: "Vivek Singh",
    initials: "VS",
    exam: "SSC Aspirant · CGL 2026",
    info: "3 shared questions · 4 days connected",
  },
  {
    id: 4,
    name: "Neha Singh",
    initials: "NS",
    exam: "Banking Aspirant · IBPS PO",
    info: "Accountability partner · 2 shared resources",
  },
  {
    id: 5,
    name: "Arjun Kumar",
    initials: "AK",
    exam: "SSC Aspirant · CGL 2026",
    info: "5 shared questions · 1 week connected",
  },
  {
    id: 6,
    name: "Rahul Sharma",
    initials: "RS",
    exam: "Banking Aspirant · SBI PO",
    info: "Study partner · 3 shared resources",
  },
];

interface PrepMatesDialogProps {
  open: boolean;
  onClose: () => void;
}

function PrepMatesDialog({ open, onClose }: PrepMatesDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} cls="sm:max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-light px-5 py-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">PrepMates</h2>

          <p className="mt-0.5 text-sm text-text-secondary">
            People you’re preparing alongside.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-600">
            12
          </span>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary transition hover:bg-background-secondary"
          >
            <Icon icon="solar:close-linear" className="text-xl" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between gap-4 border-b border-border-light bg-background-secondary px-5 py-4">
        <p className="text-sm text-text-tertiary">12 PrepMates</p>

        <div className="relative w-64">
          <input
            type="text"
            placeholder="Search PrepMates"
            className="h-11 w-full rounded-xl border border-border-default bg-background-card px-3 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-primary-600"
          />
        </div>
      </div>

      {/* List */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5">
        {PREP_MATES.map((mate) => (
          <div
            key={mate.id}
            className="flex items-center gap-4 border-b border-border-light py-5 last:border-b-0"
          >
            {/* Avatar */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-50 text-base font-bold text-primary-600">
              {mate.initials}
            </div>

            {/* Info */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-text-primary">
                  {mate.name}
                </h3>

                <span className="inline-flex items-center gap-1 rounded-lg bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-success-500" />
                  PrepMate
                </span>
              </div>

              <p className="mt-1 text-sm text-text-secondary">{mate.exam}</p>

              <p className="mt-1 text-sm text-text-secondary">{mate.info}</p>
            </div>

            {/* Action */}
            <button
              type="button"
              className="shrink-0 text-sm font-semibold text-primary-600 transition hover:text-primary-700"
            >
              View profile
            </button>
          </div>
        ))}
      </div>
    </Dialog>
  );
}

export default PrepMatesDialog;
