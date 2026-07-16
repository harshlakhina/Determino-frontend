import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { Controller, useFormContext } from "react-hook-form";

type RHFTextFieldProps = {
  name: string;
  label?: string;
  multiline?: boolean;
} & InputHTMLAttributes<HTMLInputElement> &
  TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function RHFTextField({
  name,
  label,
  multiline = false,
  required,
  className = "",
  ...props
}: RHFTextFieldProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={{
        required: required ? `${label || "This field"} is required` : false,
      }}
      render={({ field, fieldState: { error } }) => {
        const fieldClassName = `
          w-full rounded-lg border px-3 py-2 outline-none transition-all
          ${multiline ? "min-h-[100px] resize-y" : ""}
          ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200"
              : "border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
          }
          ${className}
        `;

        return (
          <div className="w-full">
            {label && (
              <label
                htmlFor={name}
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                {label}

                {required && <span className="ml-1 text-red-500">*</span>}
              </label>
            )}

            {multiline ? (
              <textarea
                {...props}
                {...field}
                id={name}
                rows={4}
                value={field.value ?? ""}
                className={fieldClassName}
              />
            ) : (
              <input
                {...props}
                {...field}
                id={name}
                value={field.value ?? ""}
                className={fieldClassName}
              />
            )}

            {error && (
              <p className="mt-1 text-sm text-red-500">
                {String(error.message)}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
