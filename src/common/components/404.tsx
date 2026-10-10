import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FCFCFF] px-5 py-6 text-center">
      {/* Error Badge */}
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#F5F3FF] px-4 py-1.5 text-xs font-bold text-[#4939C7]">
        <Icon icon="mdi:alert-circle-outline" className="h-3.5 w-3.5" />
        ERROR 404
      </div>

      {/* Illustration */}
      <div className="mx-auto mb-4 h-[360px] w-[320px] max-w-[90vw]">
        <svg
          viewBox="0 0 320 340"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEE8D6" />
              <stop offset="100%" stopColor="#F5D0B5" />
            </linearGradient>

            <linearGradient id="skinShadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E2B798" />
              <stop offset="100%" stopColor="#CA9773" />
            </linearGradient>

            <linearGradient
              id="hoodieGrad"
              x1="110"
              y1="100"
              x2="210"
              y2="240"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7A63F7" />
              <stop offset="100%" stopColor="#4939C7" />
            </linearGradient>

            <linearGradient
              id="hairGrad"
              x1="130"
              y1="10"
              x2="190"
              y2="50"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#2D2236" />
              <stop offset="100%" stopColor="#16111C" />
            </linearGradient>

            <filter
              id="softShadow"
              x="-15%"
              y="-15%"
              width="130%"
              height="130%"
            >
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="4"
                floodColor="#1C2033"
                floodOpacity="0.08"
              />
            </filter>

            <filter
              id="bookShadow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="10"
                floodColor="#1C2033"
                floodOpacity="0.14"
              />
            </filter>
          </defs>

          {/* Floor Shadow */}
          <ellipse cx="160" cy="326" rx="80" ry="6.5" fill="#E7E9F3" />
          <ellipse cx="160" cy="326" rx="46" ry="3" fill="#D5D8E6" />

          {/* Paper Airplane */}
          <g transform="translate(42, 54) rotate(-16)" opacity="0.85">
            <polygon points="0,14 26,0 18,22" fill="#E0E7FF" />
            <polygon points="10,16 26,0 18,22" fill="#C7D2FE" />
            <polygon points="10,16 14,21 18,22" fill="#818CF8" />
          </g>

          {/* Sparkles */}
          <path
            d="M50 115 L52 121 L58 123 L52 125 L50 131 L48 125 L42 123 L48 121 Z"
            fill="#FBBF24"
          />

          <path
            d="M272 82 L274 86 L278 88 L274 90 L272 94 L270 90 L266 88 L270 86 Z"
            fill="#FBBF24"
          />

          {/* Question Bubble */}
          <g transform="translate(244, 40)" filter="url(#softShadow)">
            <circle cx="15" cy="15" r="15" fill="#FFFFFF" />
            <text
              x="10.5"
              y="21.5"
              fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto"
              fontWeight="900"
              fontSize="18"
              fill="#5746DF"
            >
              ?
            </text>
          </g>

          {/* Backpack */}
          <path
            d="M147 86 C147 76 173 76 173 86"
            stroke="#251C4E"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          <rect x="122" y="98" width="76" height="84" rx="16" fill="#2B205D" />

          {/* Pants */}
          <path
            d="M136 228 L134 304 C134 307 146 308 149 305 L152 228 Z"
            fill="#2B2E3E"
          />

          <path
            d="M168 228 L171 305 C174 308 186 307 186 304 L184 228 Z"
            fill="#2B2E3E"
          />

          {/* Shoes */}
          <path
            d="M124 304 C124 297 150 297 152 304 L152 316 C152 319 124 319 124 316 Z"
            fill="#5746DF"
          />

          <rect
            x="124"
            y="312"
            width="28"
            height="4.5"
            rx="1.5"
            fill="#FFFFFF"
          />

          <line
            x1="132"
            y1="301"
            x2="142"
            y2="301"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <path
            d="M168 304 C170 297 196 297 196 304 L196 316 C196 319 168 319 168 316 Z"
            fill="#5746DF"
          />

          <rect
            x="168"
            y="312"
            width="28"
            height="4.5"
            rx="1.5"
            fill="#FFFFFF"
          />

          <line
            x1="178"
            y1="301"
            x2="188"
            y2="301"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Hoodie */}
          <path
            d="M120 114 C132 104 188 104 200 114 L192 232 C184 238 136 238 128 232 Z"
            fill="url(#hoodieGrad)"
          />

          {/* Backpack Straps */}
          <path
            d="M130 110 Q126 142 132 195"
            stroke="#251C4E"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M130 110 Q126 142 132 195"
            stroke="#3C2F7F"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M190 110 Q194 142 188 195"
            stroke="#251C4E"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M190 110 Q194 142 188 195"
            stroke="#3C2F7F"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Hoodie Strings */}
          <polygon points="152,106 168,106 160,118" fill="#FFFFFF" />

          <path
            d="M148 114 C146 126 145 135 147 142"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <rect x="145.5" y="140" width="3" height="4" rx="1" fill="#CBD5E1" />

          <path
            d="M172 114 C174 126 175 135 173 142"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <rect x="171.5" y="140" width="3" height="4" rx="1" fill="#CBD5E1" />

          {/* Student ID */}
          <path
            d="M154 112 L156 148 M166 112 L164 148"
            stroke="#F59E0B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <g transform="translate(152, 146)">
            <rect
              x="0"
              y="0"
              width="16"
              height="22"
              rx="3"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1"
            />

            <rect
              x="2.5"
              y="3"
              width="11"
              height="6.5"
              rx="1.5"
              fill="#5746DF"
            />

            <circle cx="8" cy="6.2" r="1.8" fill="#FFFFFF" />

            <rect x="2.5" y="12" width="11" height="2" rx="1" fill="#94A3B8" />

            <rect
              x="2.5"
              y="16"
              width="7"
              height="1.8"
              rx="0.9"
              fill="#CBD5E1"
            />
          </g>

          {/* Neck */}
          <path
            d="M150 74 L170 74 L171 108 C164 110 156 110 149 108 Z"
            fill="url(#skin)"
          />

          <path
            d="M150 76 Q160 84 170 76 L170 82 Q160 88 150 82 Z"
            fill="url(#skinShadow)"
            opacity="0.35"
          />

          {/* Head */}
          <path
            d="M136 44 C136 28 146 22 160 22 C174 22 184 28 184 44 C184 64 176 77 166 82 L154 82 C144 77 136 64 136 44 Z"
            fill="url(#skin)"
          />

          {/* Ears */}
          <ellipse cx="135" cy="52" rx="3.8" ry="6.2" fill="url(#skin)" />

          <ellipse cx="185" cy="52" rx="3.8" ry="6.2" fill="url(#skin)" />

          {/* Hair */}
          <path
            d="M133 46 C133 22 144 12 160 12 C176 12 187 22 187 46 C187 50 184 50 183 46 C180 26 172 18 160 18 C148 18 140 26 137 46 C136 50 133 50 133 46 Z"
            fill="#140F1B"
          />

          <polygon points="135,42 135,50 137.5,46" fill="#181220" />

          <polygon points="185,42 185,50 182.5,46" fill="#181220" />

          <path
            d="M133 40 C131 20 142 8 160 8 C178 8 189 20 187 40 C183 36 177 34 171 35 C164 36 156 32 149 35 C141 33 136 36 133 40 Z"
            fill="url(#hairGrad)"
          />

          {/* Hair Bangs */}
          <path
            d="M149 32 C142 32 136 35 134 42 C138 39 144 38 148 40 C151 37 154 34 156 33 Z"
            fill="#2A2033"
          />

          <path
            d="M171 32 C178 32 184 35 186 42 C182 39 176 38 172 40 C169 37 166 34 164 33 Z"
            fill="#2A2033"
          />

          <path
            d="M152 30 C155 35 158 37 160 37 C162 37 165 35 168 30 C164 32 156 32 152 30 Z"
            fill="#1C1523"
          />

          {/* Hair Highlights */}
          <path
            d="M144 18 C150 13 158 13 164 16 C158 15 150 15 144 18 Z"
            fill="#5C476F"
            opacity="0.65"
          />

          <path
            d="M166 15 C172 13 178 15 182 19 C177 17 172 16 166 15 Z"
            fill="#5C476F"
            opacity="0.65"
          />

          {/* Eyebrows */}
          <polygon points="141,40.5 155,40.5 154,43.5 142,43" fill="#1E1724" />

          <polygon points="165,40.5 179,40.5 178,43 166,43.5" fill="#1E1724" />

          {/* Glasses */}
          <rect
            x="139"
            y="44"
            width="18"
            height="14.5"
            rx="3.5"
            stroke="#1A1F2C"
            strokeWidth="1.8"
            fill="#FFFFFF"
            fillOpacity="0.06"
          />

          <rect
            x="163"
            y="44"
            width="18"
            height="14.5"
            rx="3.5"
            stroke="#1A1F2C"
            strokeWidth="1.8"
            fill="#FFFFFF"
            fillOpacity="0.06"
          />

          <path
            d="M157 48 Q160 46.5 163 48"
            stroke="#1A1F2C"
            strokeWidth="1.8"
            fill="none"
          />

          <line
            x1="139"
            y1="47"
            x2="135"
            y2="47"
            stroke="#1A1F2C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          <line
            x1="181"
            y1="47"
            x2="185"
            y2="47"
            stroke="#1A1F2C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          <line
            x1="141"
            y1="47"
            x2="147"
            y2="47"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.8"
          />

          <line
            x1="165"
            y1="47"
            x2="171"
            y2="47"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Eyes */}
          <circle cx="148" cy="51.5" r="2.4" fill="#1A1F2C" />

          <circle cx="149" cy="50.8" r="0.8" fill="#FFFFFF" />

          <circle cx="172" cy="51.5" r="2.4" fill="#1A1F2C" />

          <circle cx="173" cy="50.8" r="0.8" fill="#FFFFFF" />

          {/* Nose */}
          <path
            d="M160 50 L160 59 L156.5 61"
            stroke="#DCA580"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Smile */}
          <path
            d="M154 69 Q160 73 166 69"
            stroke="#1A1F2C"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Arms */}
          <path
            d="M118 120 C102 142 94 162 96 182"
            stroke="url(#hoodieGrad)"
            strokeWidth="13"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M202 120 C218 142 226 162 224 182"
            stroke="url(#hoodieGrad)"
            strokeWidth="13"
            strokeLinecap="round"
            fill="none"
          />

          {/* Sleeve Cuffs */}
          <rect x="90" y="180" width="14" height="7" rx="3.5" fill="#3D2FC0" />

          <rect x="216" y="180" width="14" height="7" rx="3.5" fill="#3D2FC0" />

          {/* Notebook */}
          <g transform="translate(92, 154)" filter="url(#bookShadow)">
            <rect x="0" y="0" width="136" height="86" rx="8" fill="#1E2433" />

            <rect x="4" y="4" width="128" height="78" rx="6" fill="#FFFFFF" />

            <line
              x1="12"
              y1="14"
              x2="124"
              y2="14"
              stroke="#F1F3F9"
              strokeWidth="2"
            />

            <polygon points="120,4 128,4 128,14 124,11 120,14" fill="#5746DF" />

            {/* Notebook Rings */}
            <circle cx="20" cy="3" r="2.5" fill="#5746DF" />
            <circle cx="36" cy="3" r="2.5" fill="#5746DF" />
            <circle cx="52" cy="3" r="2.5" fill="#5746DF" />
            <circle cx="84" cy="3" r="2.5" fill="#5746DF" />
            <circle cx="100" cy="3" r="2.5" fill="#5746DF" />
            <circle cx="116" cy="3" r="2.5" fill="#5746DF" />

            {/* 404 */}
            <text
              x="68"
              y="45"
              fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto"
              fontWeight="900"
              fontSize="34"
              fill="#5746DF"
              textAnchor="middle"
              letterSpacing="1"
            >
              404
            </text>

            {/* Highlighter */}
            <rect
              x="22"
              y="54"
              width="92"
              height="15"
              rx="3"
              fill="#FEF08A"
              opacity="0.75"
            />

            {/* Page Not Found */}
            <text
              x="68"
              y="65"
              fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto"
              fontWeight="900"
              fontSize="9"
              fill="#1C2033"
              textAnchor="middle"
              letterSpacing="1.2"
            >
              PAGE NOT FOUND!
            </text>

            <line
              x1="28"
              y1="74"
              x2="108"
              y2="74"
              stroke="#E2E8F0"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {/* Left Hand */}
          <g>
            <path d="M96 182 L103 182 L106 195 L95 195 Z" fill="url(#skin)" />

            <path
              d="M94 182 C98 180 105 182 106 186 C106 189 98 189 94 185 Z"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />

            <rect
              x="94"
              y="188"
              width="13"
              height="4.5"
              rx="2.25"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />

            <rect
              x="94"
              y="193.5"
              width="14"
              height="4.5"
              rx="2.25"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />

            <rect
              x="95"
              y="199"
              width="13"
              height="4.5"
              rx="2.25"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />

            <rect
              x="96"
              y="204.5"
              width="11"
              height="4"
              rx="2"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />
          </g>

          {/* Right Hand */}
          <g>
            <path d="M224 182 L217 182 L214 195 L225 195 Z" fill="url(#skin)" />

            <path
              d="M226 182 C222 180 215 182 214 186 C214 189 222 189 226 185 Z"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />

            <rect
              x="213"
              y="188"
              width="13"
              height="4.5"
              rx="2.25"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />

            <rect
              x="212"
              y="193.5"
              width="14"
              height="4.5"
              rx="2.25"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />

            <rect
              x="212"
              y="199"
              width="13"
              height="4.5"
              rx="2.25"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />

            <rect
              x="213"
              y="204.5"
              width="11"
              height="4"
              rx="2"
              fill="url(#skin)"
              stroke="#DCA580"
              strokeWidth="0.8"
            />
          </g>
        </svg>
      </div>

      {/* Error Content */}
      <h1 className="mb-2 text-[26px] font-extrabold text-[#1E1B4B]">
        Looks like you've strayed off syllabus!
      </h1>

      <p className="mx-auto mb-7 max-w-[480px] text-[14.5px] leading-[1.6] text-[#6B7280]">
        The page or topic you are looking for doesn't exist or has been moved to
        a different module.
      </p>

      {/* Back to Home */}
      <div className="flex items-center justify-center">
        <Link
          to="/"
          className="
            inline-flex
            items-center
            gap-2
            rounded-[10px]
            bg-[#5746DF]
            px-7
            py-3
            text-sm
            font-bold
            text-white
            shadow-[0_4px_14px_rgba(87,70,223,0.25)]
            transition-all
            duration-150
            hover:-translate-y-px
            hover:bg-[#4939C7]
          "
        >
          <Icon icon="mdi:home-outline" className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
