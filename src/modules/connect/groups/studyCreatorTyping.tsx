interface StudyCreatorTypingProps {
  isVisible: boolean;
  userName: string;
}

function StudyCreatorTyping({ isVisible, userName }: StudyCreatorTypingProps) {
  return (
    <div
      className={`pointer-events-none absolute bottom-full left-6 z-20 flex flex-col items-start gap-1 transition-all duration-[400ms] ${
        isVisible
          ? "translate-y-[20px] opacity-100"
          : "translate-y-full opacity-0"
      }`}
    >
      {/* Status */}
      <div className="flex items-center gap-1.5 rounded-[20px] border border-white/10 bg-[#1A1B23]/90 px-3 py-[5px] text-[11.5px] font-semibold text-white shadow-[0_4px_15px_rgba(0,0,0,0.15)] backdrop-blur-xl">
        <span>{userName} is typing</span>

        <span className="flex gap-[3px]">
          <span className="h-1 w-1 animate-pulse rounded-full bg-[#8B7FF5]" />

          <span
            className="h-1 w-1 animate-pulse rounded-full bg-[#8B7FF5]"
            style={{ animationDelay: "200ms" }}
          />

          <span
            className="h-1 w-1 animate-pulse rounded-full bg-[#8B7FF5]"
            style={{ animationDelay: "400ms" }}
          />
        </span>
      </div>

      {/* Study Creator */}
      <svg
        className="h-[120px] w-[90px]"
        viewBox="0 0 160 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* KEEP YOUR EXISTING SVG PATHS HERE */}

        <path d="M80 14L30 32L80 50L130 32L80 14Z" fill="#2C2683" />

        <path d="M50 41V58C50 66 110 66 110 58V41" fill="#1F1A65" />

        <path
          d="M118 36V68"
          stroke="#FFB800"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <circle cx="118" cy="70" r="3" fill="#FFB800" />

        <path d="M54 44L44 26L66 38Z" fill="#4A3FD4" />
        <path d="M106 44L116 26L94 38Z" fill="#4A3FD4" />

        <rect x="50" y="36" width="60" height="52" rx="26" fill="#5B4FE9" />

        <circle cx="67" cy="58" r="15" fill="white" />
        <circle cx="93" cy="58" r="15" fill="white" />

        <circle cx="67" cy="58" r="8" fill="#2C2683" />
        <circle cx="93" cy="58" r="8" fill="#2C2683" />

        <circle cx="69" cy="56" r="3" fill="white" />
        <circle cx="95" cy="56" r="3" fill="white" />

        <polygon points="80,63 74,73 86,73" fill="#FFB800" />

        <path
          d="M52 86C52 79.3726 57.3726 74 64 74H96C102.627 74 108 79.3726 108 86V136H52V86Z"
          fill="#5B4FE9"
        />

        <path
          d="M72 88C72 92 76 92 76 88"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M84 88C84 92 88 92 88 88"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M78 96C78 100 82 100 82 96"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M52 88L40 112C38.5 115 41 119 44 118L58 110"
          stroke="#4A3FD4"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M108 88L120 112C121.5 115 119 119 116 118L102 110"
          stroke="#4A3FD4"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <rect
          x="52"
          y="102"
          width="56"
          height="36"
          rx="4"
          fill="#3B82F6"
          stroke="#1D4ED8"
          strokeWidth="2"
        />

        <line
          x1="80"
          y1="102"
          x2="80"
          y2="138"
          stroke="#1E40AF"
          strokeWidth="2.5"
        />

        <line
          x1="58"
          y1="112"
          x2="74"
          y2="112"
          stroke="#EFF6FF"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <line
          x1="58"
          y1="120"
          x2="74"
          y2="120"
          stroke="#EFF6FF"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <line
          x1="86"
          y1="112"
          x2="102"
          y2="112"
          stroke="#EFF6FF"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <line
          x1="86"
          y1="120"
          x2="102"
          y2="120"
          stroke="#EFF6FF"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <rect x="62" y="136" width="14" height="52" rx="4" fill="#2B2E3A" />

        <rect x="84" y="136" width="14" height="52" rx="4" fill="#2B2E3A" />

        <path
          d="M56 192C56 187.582 59.5817 184 64 184H78V194H56V192Z"
          fill="white"
        />

        <path d="M56 192H78V196H56V192Z" fill="#E9EAF0" />

        <path
          d="M82 184H96C100.418 184 104 187.582 104 192V194H82V184Z"
          fill="white"
        />

        <path d="M82 192H104V196H82V192Z" fill="#E9EAF0" />
      </svg>
    </div>
  );
}

export default StudyCreatorTyping;
