import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import type { RHFDropdownProps } from "./types";
import ExamDropdownShimmer from "@/modules/discover/shimmer/examDropdownShimmer";

export default function RHFDropdown({
  name,
  options,
  placeholder = "Select an option",
  searchPlaceholder = "Search exam name...",
  className = "",
  onOpen,
  loading,
  fullWidth = false,
}: RHFDropdownProps) {
  const { control } = useFormContext();

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [position, setPosition] = useState({
    top: 0,
    left: 0,
    width: 260,
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        !dropdownRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !triggerRef.current) return;

    const updatePosition = () => {
      const rect = triggerRef.current!.getBoundingClientRect();
      const width = fullWidth
        ? Math.min(rect.width, window.innerWidth - 16)
        : 260;

      let left = fullWidth ? rect.left : rect.right - width;

      left = Math.max(8, Math.min(left, window.innerWidth - width - 8));

      setPosition({
        top: rect.bottom + 6,
        left,
        width,
      });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen, fullWidth]);

  const handleToggle = () => {
    const nextOpen = !isOpen;

    setIsOpen(nextOpen);
    setSearch("");

    if (nextOpen) onOpen?.();
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selectedOption = options.find(
          (option) => option.value === field.value,
        );

        const filteredOptions = options.filter((option) =>
          option.label.toLowerCase().includes(search.toLowerCase()),
        );

        const handleSelect = (value: string) => {
          field.onChange(value);
          setIsOpen(false);
          setSearch("");
        };

        return (
          <>
            <button
              ref={triggerRef}
              type="button"
              onClick={handleToggle}
              className={`flex h-9 items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-4 text-xs font-semibold text-primary-600 transition hover:bg-primary-100 ${
                fullWidth ? "w-full justify-between" : "shrink-0"
              } ${className}`}
            >
              <span
                className={fullWidth ? "truncate" : "max-w-[120px] truncate"}
              >
                {selectedOption?.label || placeholder}
              </span>

              <Icon
                icon="mdi:chevron-down"
                className={`shrink-0 text-sm transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div
                ref={dropdownRef}
                className="fixed z-[100] overflow-hidden rounded-xl border border-border-light bg-background-card shadow-[0_8px_24px_rgba(30,27,75,0.10)]"
                style={{
                  top: position.top,
                  left: position.left,
                  width: position.width,
                }}
              >
                <div className="p-2.5">
                  <div className="relative">
                    <Icon
                      icon="mdi:magnify"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[16px] text-text-secondary"
                    />

                    <input
                      type="text"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder={searchPlaceholder}
                      autoFocus
                      className="h-9 w-full rounded-lg border border-border-light bg-background-secondary pl-8 pr-2.5 text-xs text-text-primary outline-none placeholder:text-text-secondary focus:border-primary-300"
                    />
                  </div>
                </div>

                <div className="max-h-[220px] overflow-y-auto px-1.5 pb-1.5 scrollbar-thin">
                  {loading ? (
                    <ExamDropdownShimmer />
                  ) : filteredOptions.length > 0 ? (
                    filteredOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelect(option.value)}
                        className={`flex h-9 w-full items-center rounded-lg px-2.5 text-left text-xs font-medium transition ${
                          field.value === option.value
                            ? "bg-primary-50 font-semibold text-primary-600"
                            : "text-text-secondary hover:bg-background-secondary hover:text-text-primary"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))
                  ) : (
                    <p className="px-2.5 py-4 text-center text-xs text-text-secondary">
                      No exams found
                    </p>
                  )}
                </div>
              </div>
            )}

            {error && (
              <p className="mt-1 text-xs text-error-500">
                {String(error.message)}
              </p>
            )}
          </>
        );
      }}
    />
  );
}
