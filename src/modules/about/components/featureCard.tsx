import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { FeatureCardProps } from "../types";

export default function FeatureCard({
  title,
  description,
  icon,
  fullWidth = false,
}: FeatureCardProps) {
  return (
    <article
      className={`flex flex-col gap-3 rounded-[10px] border border-border-default bg-background-card p-6 sm:p-7 ${
        fullWidth ? "sm:col-span-2" : ""
      }`}
    >
      <div className="mb-1 flex h-8 w-8 items-center justify-center rounded-lg border border-border-default bg-background-secondary text-primary-600">
        <Icon icon={ICONS[icon]} width={18} height={18} aria-hidden="true" />
      </div>

      <h3 className="text-lg font-semibold tracking-tight text-text-primary">
        {title}
      </h3>

      <p className="text-sm leading-relaxed text-text-secondary">
        {description}
      </p>
    </article>
  );
}
