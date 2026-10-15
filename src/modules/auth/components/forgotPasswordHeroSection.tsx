import { STRINGS } from "@/common/constants/string";

function ForgotPasswordHeroSection() {
  const content = STRINGS.auth.forgotPassword.hero;

  return (
    <aside className="hidden flex-col justify-between bg-[#F1EFFE] p-10 lg:flex lg:min-h-[600px]">
      {/* Badge */}
      <div>
        <div className="inline-flex w-fit items-center rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-[#4A3FD4] shadow-[0_2px_8px_rgba(91,79,233,0.1)]">
          Don't worry, we've got you
        </div>
      </div>

      {/* Student illustration */}
      <div className="my-[10px] flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 450 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={content.imageAlt}
          className="h-auto w-full max-w-[350px]"
        >
          <defs>
            <linearGradient
              id="studentSkin"
              x1="180"
              y1="105"
              x2="255"
              y2="205"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F8D7BC" />
              <stop offset="1" stopColor="#E5A47C" />
            </linearGradient>

            <linearGradient
              id="studentTop"
              x1="165"
              y1="210"
              x2="285"
              y2="340"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#6758F0" />
              <stop offset="1" stopColor="#4C3ECE" />
            </linearGradient>

            <linearGradient
              id="studentHair"
              x1="176"
              y1="82"
              x2="274"
              y2="145"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#432F2B" />
              <stop offset="1" stopColor="#231F2A" />
            </linearGradient>

            <filter
              id="softShadow"
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
            >
              <feDropShadow
                dx="0"
                dy="2.5"
                stdDeviation="3.5"
                floodColor="#5B4FE9"
                floodOpacity="0.12"
              />
            </filter>
          </defs>

          <circle cx="225" cy="225" r="165" fill="#E8EBFF" />
          <circle cx="225" cy="225" r="130" fill="#F4F5FF" />
          <ellipse cx="225" cy="456" rx="80" ry="7" fill="#DCE0F8" />

          <g filter="url(#softShadow)">
            <circle cx="82" cy="150" r="21" fill="#FFFFFF" />
            <text
              x="82"
              y="158"
              textAnchor="middle"
              fontSize="24"
              fontWeight="800"
              fill="#5B4FE9"
              fontFamily="sans-serif"
            >
              ?
            </text>
          </g>

          <g filter="url(#softShadow)">
            <circle cx="368" cy="116" r="18" fill="#FFFFFF" />
            <text
              x="368"
              y="123"
              textAnchor="middle"
              fontSize="21"
              fontWeight="800"
              fill="#5B4FE9"
              fontFamily="sans-serif"
            >
              ?
            </text>
          </g>

          {/* Legs */}
          <path d="M183 328 L221 332 L216 432 L181 432 Z" fill="#3E3D6C" />
          <path d="M227 332 L265 328 L269 432 L234 432 Z" fill="#484578" />

          {/* Sneakers */}
          <path
            d="M170 432 C170 426 182 422 200 422 C215 422 223 426 223 432 L225 446 C225 452 216 455 196 455 C176 455 168 452 168 446 Z"
            fill="#FFFFFF"
            stroke="#D7DAEB"
            strokeWidth="1.8"
          />
          <path
            d="M170 444 Q196 442 223 444"
            stroke="#CBD0E6"
            strokeWidth="1.5"
          />

          <path
            d="M227 432 C227 426 235 422 250 422 C268 422 280 426 280 432 L282 446 C282 452 274 455 254 455 C234 455 226 452 226 446 Z"
            fill="#FFFFFF"
            stroke="#D7DAEB"
            strokeWidth="1.8"
          />
          <path
            d="M227 444 Q254 442 281 444"
            stroke="#CBD0E6"
            strokeWidth="1.5"
          />

          {/* Sweater */}
          <path
            d="M196 214 L156 234 L146 254 Q164 258 182 248 L182 332 Q225 336 268 332 L268 248 Q286 258 304 254 L294 234 L254 214 Z"
            fill="url(#studentTop)"
          />
          <path
            d="M182 332 Q225 336 268 332"
            stroke="#4032BF"
            strokeWidth="2.5"
          />

          {/* Shirt collar */}
          <path
            d="M210 184 L210 212 Q225 224 240 212 L240 184 Z"
            fill="url(#studentSkin)"
          />
          <path
            d="M198 210 L214 204 L225 220 L236 204 L252 210 L240 226 Q225 234 210 226 Z"
            fill="#FFFFFF"
          />
          <path
            d="M214 204 L225 220 L236 204"
            stroke="#D8DCF4"
            strokeWidth="1.5"
          />

          {/* Left arm */}
          <path
            d="M160 250 L140 264"
            stroke="url(#studentSkin)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <circle cx="140" cy="264" r="7" fill="url(#studentSkin)" />
          <path
            d="M140 264 L176 280"
            stroke="url(#studentSkin)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M158 230 L146 254 Q164 258 178 248 L184 226 Z"
            fill="url(#studentTop)"
          />
          <path
            d="M146 254 Q164 258 178 248"
            stroke="#4032BF"
            strokeWidth="1.8"
          />
          <path
            d="M170 276 L175 284"
            stroke="url(#studentSkin)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M172 276 C174 272 178 271 182 273 C186 275 187 278 186 281 C187 284 186 288 184 290 C182 292 178 292 174 288 C171 285 170 280 172 276 Z"
            fill="url(#studentSkin)"
            stroke="#D8926E"
            strokeWidth="1.2"
          />
          <path
            d="M174 275 C178 273 182 274 183 277 C182 280 177 281 175 278"
            stroke="#D8926E"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M185 280 C182 281 179 281 177 280 M185 284 C182 285 179 285 177 284 M183 288 C181 289 179 289 177 288"
            stroke="#D8926E"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Ears */}
          <ellipse cx="182" cy="154" rx="9" ry="13" fill="#E8AD87" />
          <ellipse cx="268" cy="154" rx="9" ry="13" fill="#E8AD87" />
          <path
            d="M183 150 Q185 155 182 158 M267 150 Q265 155 268 158"
            stroke="#D18E66"
            strokeWidth="1.8"
          />

          {/* Face */}
          <path
            d="M186 130 C186 102 225 102 225 102 C225 102 264 102 264 130 L261 168 C256 193 225 199 225 199 C225 199 194 193 189 168 Z"
            fill="url(#studentSkin)"
          />

          {/* Hair */}
          <path
            d="M179 148 C174 112 198 94 225 94 C238 94 245 88 250 82 C253 88 258 84 262 80 C265 86 270 86 273 98 C276 112 272 144 270 146 L262 140 L257 122 C240 130 219 123 202 119 C190 125 186 142 186 150 Z"
            fill="url(#studentHair)"
          />
          <path
            d="M190 120 Q206 102 226 104 Q246 106 258 120"
            stroke="#5E433B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Face details */}
          <ellipse
            cx="196"
            cy="170"
            rx="8"
            ry="4"
            fill="#E88C80"
            opacity="0.32"
          />
          <ellipse
            cx="254"
            cy="170"
            rx="8"
            ry="4"
            fill="#E88C80"
            opacity="0.32"
          />
          <path
            d="M194 135 Q206 123 218 133 M232 133 Q244 125 256 135"
            stroke="#3E2B27"
            strokeWidth="3.6"
            strokeLinecap="round"
          />

          <ellipse cx="206" cy="153" rx="7" ry="8.5" fill="#FFFFFF" />
          <circle cx="208" cy="152" r="4.2" fill="#202533" />
          <circle cx="210" cy="150" r="1.5" fill="#FFFFFF" />

          <ellipse cx="244" cy="153" rx="7" ry="8.5" fill="#FFFFFF" />
          <circle cx="242" cy="152" r="4.2" fill="#202533" />
          <circle cx="244" cy="150" r="1.5" fill="#FFFFFF" />

          <path
            d="M224 158 Q220 168 225 171 Q229 171 230 168"
            stroke="#CA8869"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M213 186 Q225 178 237 185"
            stroke="#87473D"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Right arm */}
          <path
            d="M270 232 L302 248"
            stroke="url(#studentSkin)"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx="302" cy="248" r="7" fill="url(#studentSkin)" />
          <path
            d="M302 248 Q296 195 272 138"
            stroke="url(#studentSkin)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M266 216 Q284 222 296 234 L288 254 Q274 248 260 242 Z"
            fill="url(#studentTop)"
          />
          <path
            d="M288 254 Q274 248 260 242"
            stroke="#4032BF"
            strokeWidth="1.8"
          />

          {/* Hand scratching head */}
          <path
            d="M272 138 C268 128 266 116 269 108 C272 102 278 103 277 112 C276 122 273 132 272 138 Z"
            fill="url(#studentSkin)"
            stroke="#D8926E"
            strokeWidth="1.1"
          />
          <path
            d="M270 134 C265 130 262 125 265 121 C268 119 271 124 272 128"
            fill="url(#studentSkin)"
            stroke="#D8926E"
            strokeWidth="1.1"
          />
          <path
            d="M273 112 C272 107 267 106 262 109 C258 111 260 115 264 114 M269 106 C267 101 262 100 257 103 C253 105 255 110 259 109 M264 101 C261 95 255 95 250 99 C246 102 248 107 252 105 M258 97 C254 91 247 92 242 96 C238 99 241 104 246 102"
            fill="url(#studentSkin)"
            stroke="#D8926E"
            strokeWidth="1.1"
          />
          <path
            d="M276 74 C282 72 287 76 288 82 M283 84 C288 85 292 89 292 94"
            stroke="#776AF1"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Footer */}
      <div className="text-center">
        <h3 className="mb-1.5 text-[19px] font-extrabold text-[#1A1B23]">
          Hmm... stuck on your password?
        </h3>
        <p className="text-[13.5px] leading-[1.55] text-[#6B6F80]">
          No worries. Enter your registered email and we'll send a secure reset
          link right away.
        </p>
      </div>
    </aside>
  );
}

export default ForgotPasswordHeroSection;
