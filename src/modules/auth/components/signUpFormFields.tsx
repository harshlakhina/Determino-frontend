import RHFTextField from "@/common/form/rhfTextField";
import type { SignUpFormFieldsProps } from "../types";

function SignUpFormFields({ fields }: SignUpFormFieldsProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <RHFTextField
          name="fullName"
          label={fields.firstName.label}
          placeholder={fields.firstName.placeholder}
          autoComplete="given-name"
          required
        />

        <RHFTextField
          name="lastName"
          label={fields.lastName.label}
          placeholder={fields.lastName.placeholder}
          autoComplete="family-name"
          required
        />
      </div>

      <RHFTextField
        name="email"
        label={fields.email.label}
        placeholder={fields.email.placeholder}
        type="email"
        autoComplete="email"
        required
      />

      <RHFTextField
        name="password"
        label={fields.password.label}
        placeholder={fields.password.placeholder}
        type="password"
        autoComplete="new-password"
        required
      />

      <RHFTextField
        name="confirmPassword"
        label={fields.confirmPassword.label}
        placeholder={fields.confirmPassword.placeholder}
        type="password"
        autoComplete="new-password"
        required
      />
    </div>
  );
}

export default SignUpFormFields;
