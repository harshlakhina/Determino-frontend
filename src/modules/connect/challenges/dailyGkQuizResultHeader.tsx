import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

import { ICONS } from "@/common/constants/icons";

function DailyGkQuizResultHeader() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/connect?tab=Challenges");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5EE] bg-white">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-7 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5746DF]">
            <span className="text-base font-black text-white">D</span>
          </div>

          <div>
            <p className="text-lg font-black tracking-tight text-[#171A2B]">
              Determino
            </p>

            <p className="text-[10px] font-medium text-[#8A8F9F]">
              Daily GK Challenge
            </p>
          </div>
        </div>

        {/* Back */}
        <button
          type="button"
          onClick={handleBack}
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-[#687083] transition hover:bg-[#F7F7FB] hover:text-[#171A2B]"
        >
          <Icon icon={ICONS.leftArrow} className="text-base" />

          <span>Back to Challenges</span>
        </button>
      </div>
    </header>
  );
}

export default DailyGkQuizResultHeader;
