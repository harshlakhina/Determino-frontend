import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { ICONS } from "@/common/constants/icons";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      title="Go back"
      className="flex items-center gap-2 pt-2 pl-5"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600">
        <Icon icon={ICONS.leftArrow} width={24} />
      </span>

      <span className="text-base font-semibold text-text-primary">Back</span>
    </button>
  );
}

export default BackButton;
