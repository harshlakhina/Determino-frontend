import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import PasswordToggleButton from "@/common/components/passwordToggleButton";

import type { RHFTextFieldProps } from "./types";

export default function RHFTextField({
  name,
  label,
  multiline = false,
  required,
  className = "",
  type = "text",
  leftIcon,
  ...props
}: RHFTextFieldProps) {
  const { control } = useFormContext();

  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = type === "password";

  const inputType = isPasswordField && showPassword ? "text" : type;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const fieldClassName = `
          w-full rounded-lg border px-3 py-2 outline-none transition-all
          ${multiline ? "min-h-[100px] resize-y" : ""}
          ${isPasswordField ? "pr-11" : ""}
          ${leftIcon ? "pl-9" : ""}
          ${
            error
              ? "border-error-500 focus:border-error-500 focus:ring-2 focus:ring-error-100"
              : "border-border-default focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
          }
          ${className}
        `;

        return (
          <div className="w-full">
            {label && (
              <label
                htmlFor={name}
                className="mb-1 block text-sm font-medium text-text-primary"
              >
                {label}

                {required && <span className="ml-1 text-error-500">*</span>}
              </label>
            )}

            {multiline ? (
              <textarea
                {...props}
                {...field}
                id={name}
                rows={4}
                value={field.value ?? ""}
                onChange={(event) => {
                  field.onChange(event);
                  props.onChange?.(event);
                }}
                className={fieldClassName}
              />
            ) : (
              <div className="relative">
                {leftIcon && (
                  <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
                    {leftIcon}
                  </div>
                )}

                <input
                  {...props}
                  {...field}
                  id={name}
                  type={inputType}
                  value={field.value ?? ""}
                  onChange={(event) => {
                    field.onChange(event);
                    props.onChange?.(event);
                  }}
                  className={fieldClassName}
                />

                {isPasswordField && (
                  <PasswordToggleButton
                    visible={showPassword}
                    onToggle={() => setShowPassword((previous) => !previous)}
                  />
                )}
              </div>
            )}

            {error && (
              <p className="mt-1 text-sm text-error-500">
                {String(error.message)}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
