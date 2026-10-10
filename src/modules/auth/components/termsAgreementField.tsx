import RHFCheckbox from "@/common/form/rhfCheckBox";
import { ROUTES } from "@/common/constants/routes";
import { Link } from "react-router-dom";
import type { TermsAgreementFieldProps } from "../types";

function TermsAgreementField({
  prefix,
  termsOfServiceText,
  connector,
  privacyPolicyText,
}: TermsAgreementFieldProps) {
  return (
    <div className="mt-4 rounded-xl bg-primary-50/60 px-3 py-3">
      <RHFCheckbox
        name="terms"
        required
        label={
          <span className="text-xs leading-5 text-text-secondary sm:text-sm">
            {prefix}{" "}
            <Link
              to={ROUTES.termsOfService}
              // target="_blank"
              className="font-semibold text-primary-600 hover:text-primary-700"
            >
              {termsOfServiceText}
            </Link>{" "}
            {connector}{" "}
            <Link
              to={ROUTES.privacyPolicy}
              // target="_blank"
              className="font-semibold text-primary-600 hover:text-primary-700"
            >
              {privacyPolicyText}
            </Link>
          </span>
        }
      />
    </div>
  );
}

export default TermsAgreementField;
