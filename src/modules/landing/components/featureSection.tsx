import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";

function FeaturesSection() {
  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3">
        {STRINGS.landingPage.feature.data.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-background-card px-4 py-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ backgroundColor: item.iconBg }}
            >
              <Icon
                icon={item.icon}
                className="text-xl"
                style={{ color: item.iconColor }}
              />
            </div>

            <h3 className="mt-3 text-sm font-semibold text-text-primary">
              {item.title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-neutral-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturesSection;
