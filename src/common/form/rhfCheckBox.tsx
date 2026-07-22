import type { InputHTMLAttributes } from "react";
import { Controller, useFormContext } from "react-hook-form";

type RHFCheckboxProps = {
  name: string;
  label: React.ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "type">;

export default function RHFCheckbox({
  name,
  label,
  className = "",
  required,
  ...props
}: RHFCheckboxProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          <div className="flex items-center gap-2">
            <input
              {...props}
              id={name}
              type="checkbox"
              checked={Boolean(field.value)}
              onChange={(event) => field.onChange(event.target.checked)}
              ref={field.ref}
              className={`h-4 w-4 cursor-pointer accent-primary-600 ${className}`}
            />

            <label
              htmlFor={name}
              className="cursor-pointer text-sm text-text-secondary"
            >
              {label}

              {required && <span className="ml-1 text-error-500">*</span>}
            </label>
          </div>

          {error && (
            <p className="mt-1 text-sm text-error-500">
              {String(error.message)}
            </p>
          )}
        </div>
      )}
    />
  );
}
