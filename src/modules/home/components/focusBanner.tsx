import { ICONS } from "@/common/constants/icons";
import { ROUTES } from "@/common/constants/routes";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

const bannerStrings = STRINGS.home.focus.banner;

function FocusBanner() {
  const navigate = useNavigate();

  return (
    <section
      className="
        relative
        mt-5
        overflow-hidden
        rounded-[28px]
        border
        border-[#E4D9FF]
        bg-[linear-gradient(90deg,#F4F0FF_0%,#F0EBFF_35%,#EEE8FF_65%,#EAE2FF_100%)]
      "
    >
      <div className="grid min-h-[270px] items-center gap-8 px-8 py-8 lg:grid-cols-[0.9fr_0.75fr_1.35fr] lg:px-10">
        {/* Left */}
        <div className="relative z-10">
          <h2 className="text-[40px] font-bold leading-tight text-text-primary">
            {bannerStrings.title}
          </h2>

          <p className="mt-5 max-w-[240px] text-lg leading-8 text-text-secondary">
            {bannerStrings.description}
          </p>

          <div className="mt-10 flex gap-3">
            <Icon
              icon="solar:quote-up-bold"
              className="mt-1 text-[28px] text-primary-600"
            />

            <p className="text-xl font-medium leading-8 text-primary-700">
              {bannerStrings.quote}
            </p>
          </div>
        </div>

        {/* Center */}
        <button
          type="button"
          className="group relative z-10 mx-auto flex flex-col items-center"
          onClick={() => navigate(ROUTES.focusSetup)}
        >
          <div className="relative flex h-44 w-44 items-center justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#7254FF] to-[#6d52f1] transition duration-300 group-hover:scale-105">
              <Icon icon={ICONS.play} className="ml-1 text-[52px] text-white" />
            </div>
          </div>

          <span className="mt-2 text-xl font-semibold text-text-primary">
            {bannerStrings.startButton}
          </span>
        </button>

        {/* Right */}
        {/* <div className="relative hidden h-[260px] lg:block">
          <img
            src={IMAGES.focusTorch}
            alt={bannerStrings.workspaceImageAlt}
            draggable={false}
            className="absolute bottom-0 right-0 h-full w-full select-none object-contain"
          />
        </div> */}
      </div>
    </section>
  );
}

export default FocusBanner;
