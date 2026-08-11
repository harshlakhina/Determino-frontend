import { Icon } from "@iconify/react";
import type { DrawerProps } from "./types";
import { ICONS } from "../constants/icons";

function Drawer({
  isOpen,
  onClose,
  title,
  children,
  footer,
  position = "right",
  widthClassName = "w-[85%] max-w-sm",
}: DrawerProps) {
  const positionClass =
    position === "right"
      ? `right-0 ${isOpen ? "translate-x-0" : "translate-x-full"}`
      : `left-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-common-black/40 transition-opacity duration-300 md:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 z-[60] flex h-screen flex-col bg-background-card shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${widthClassName} ${positionClass}`}
      >
        {/* Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border-default px-5">
          {title ? (
            <h2 className="text-lg font-bold text-text-primary">{title}</h2>
          ) : (
            <div />
          )}

          <button onClick={onClose}>
            <Icon icon={ICONS.cross} width={20} height={20} />
          </button>
        </div>

        {/* Dynamic content */}
        <div className="flex-1 overflow-y-auto">{children}</div>

        {footer && (
          <div className="border-t border-border-default bg-background-card p-5">
            {footer}
          </div>
        )}
      </aside>
    </>
  );
}

export default Drawer;
