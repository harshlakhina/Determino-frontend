import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import type { RHFSortDropdownProps } from "./types";

export default function RHFSortDropdown({
  name,
  options,
  placeholder = "Select",
  className = "",
}: RHFSortDropdownProps) {
  const { control } = useFormContext();

  const wrapperRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selectedOption = options.find(
          (option) => option.value === field.value,
        );

        return (
          <div ref={wrapperRef} className={`relative ${className}`}>
            {/* Trigger */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex h-11 items-center gap-2 rounded-xl border border-primary-200 bg-primary-50 px-4 text-sm font-semibold text-primary-600 transition hover:bg-primary-100"
            >
              <Icon icon="mage:filter" className="text-base" />

              <span>{selectedOption?.label || placeholder}</span>

              <Icon
                icon="mdi:chevron-up"
                className={`ml-1 text-base transition-transform duration-200 ${
                  isOpen ? "" : "rotate-180"
                }`}
              />
            </button>

            {/* Dropdown */}
            {isOpen && (
              <div className="absolute right-0 top-[48px] z-50 w-[255px] overflow-hidden rounded-2xl border border-border-light bg-background-card p-2 shadow-[0_8px_24px_rgba(30,27,75,0.10)]">
                {options.map((option) => {
                  const isSelected = field.value === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        field.onChange(option.value);
                        setIsOpen(false);
                      }}
                      className={`flex h-12 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-medium transition ${
                        isSelected
                          ? "bg-primary-50 font-semibold text-primary-600"
                          : "text-text-secondary hover:bg-background-secondary hover:text-text-primary"
                      }`}
                    >
                      <span>{option.label}</span>

                      {isSelected && (
                        <Icon
                          icon="mdi:check"
                          className="text-lg text-primary-600"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      }}
    />
  );
}
