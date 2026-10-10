import { useNavigate } from "react-router-dom";

function TooManyRequest() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-white text-[#1E1B4B]">
      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-8">
        <div className="grid w-full max-w-[1040px] grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Content */}
          <div className="px-0 text-center md:pl-3 md:text-left">
            {/* Eyebrow */}
            <div className="mb-4 flex items-center justify-center gap-2 text-sm font-bold text-primary-600 md:justify-start">
              <span className="h-[7px] w-[7px] rounded-full bg-primary-600" />
              Temporary request limit
            </div>

            {/* 429 */}
            <h1 className="text-[86px] font-bold leading-[0.9] tracking-[-5px] text-primary-600 sm:text-[96px] md:text-[108px]">
              429
            </h1>

            {/* Heading */}
            <h2 className="mt-[18px] text-[34px] font-bold leading-[1.08] tracking-[-1.5px] text-[#1E1B4B] sm:text-[38px] md:text-[40px]">
              Whoa, slow down!
            </h2>

            {/* Description */}
            <p className="mx-auto mt-3 max-w-[450px] text-base leading-[1.65] text-[#6B7280] md:mx-0">
              You've sent a few too many requests in a short time. Take a tiny
              break and we'll be ready when you are.
            </p>

            {/* Actions */}
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex h-[46px] items-center justify-center rounded-xl border-0 bg-primary-600 px-5 text-sm font-bold text-white transition-all duration-150 hover:bg-primary-700"
              >
                Try Again
              </button>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex h-[46px] items-center justify-center rounded-xl border border-[#E3E6F0] bg-white px-5 text-sm font-bold text-[#363C4F] transition-all duration-150 hover:border-[#D2D7E5] hover:bg-[#F8F8FD]"
              >
                Go Home
              </button>
            </div>
          </div>

          {/* Illustration */}
          <div className="mx-auto w-full max-w-[440px]">
            <svg
              viewBox="0 0 480 500"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Student taking a relaxed break due to request cooldown"
              className="block h-auto w-full"
            >
              <defs>
                <linearGradient
                  id="stoolGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#F5F4FD" />
                  <stop offset="100%" stopColor="#EAE8FA" />
                </linearGradient>

                <filter
                  id="badgeShadow"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feDropShadow
                    dx="0"
                    dy="6"
                    stdDeviation="10"
                    floodColor="#5746DF"
                    floodOpacity="0.12"
                  />
                </filter>
              </defs>

              {/* Ground Contact Shadows */}
              <ellipse cx="235" cy="472" rx="160" ry="14" fill="#ECECF4" />

              <ellipse
                cx="170"
                cy="468"
                rx="65"
                ry="8"
                fill="#DFDFEA"
                opacity="0.6"
              />

              {/* Modern Studio Stool / Seat Block */}
              <path
                d="M120 330 C120 318 130 310 144 310 L216 310 C230 310 240 318 240 330 L234 445 C234 454 226 460 216 460 L144 460 C134 460 126 454 126 445 Z"
                fill="url(#stoolGrad)"
                stroke="#DEDBF4"
                strokeWidth="2"
              />

              <path
                d="M125 345 L235 345"
                stroke="#DEDBF4"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Back Left Leg */}
              <path
                d="M192 312 L248 372 C255 380 256 392 252 400 L234 446 C231 454 222 458 214 455 L198 450 C190 447 186 438 189 430 L204 394 L168 340 Z"
                fill="#202234"
              />

              {/* Left Sneaker */}
              <path
                d="M216 442 L254 452 C262 454 265 462 260 467 L248 472 C236 476 208 474 198 466 L196 455 C196 448 206 440 216 442 Z"
                fill="#5746DF"
              />

              <path
                d="M198 464 C210 472 238 474 256 469 L250 474 C236 478 206 476 196 468 Z"
                fill="#FFFFFF"
              />

              {/* Student Body */}
              <path
                d="M142 216 C142 188 166 172 196 170 C228 168 252 184 258 212 L246 324 C244 336 232 344 218 344 L164 344 C150 344 138 334 138 320 Z"
                fill="#5746DF"
              />

              {/* Hoodie Neck */}
              <path d="M178 171 Q197 194 216 171 Z" fill="#FFFFFF" />

              {/* Drawstrings */}
              <path
                d="M188 184 L186 220 M206 184 L208 216"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Forefront Right Thigh */}
              <path
                d="M152 316 L230 318 C242 318 252 328 256 340 L274 416 C277 428 271 440 260 446 L248 452 C238 457 226 452 222 442 L206 376 L148 336 Z"
                fill="#292B40"
              />

              {/* Right Sneaker */}
              <path
                d="M236 442 L282 454 C292 457 296 466 290 471 L276 476 C262 480 230 478 220 468 L220 456 C220 448 226 440 236 442 Z"
                fill="#5746DF"
              />

              <path
                d="M222 466 C236 476 268 478 288 473 L280 478 C262 482 230 480 218 470 Z"
                fill="#FFFFFF"
              />

              <path
                d="M246 450 L260 454"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Left Arm */}
              <path
                d="M150 218 L118 284 C114 292 118 302 126 306 L138 310"
                stroke="#5746DF"
                strokeWidth="28"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Left Hand */}
              <g>
                <path
                  d="M132 308 C138 308 144 312 146 318 C146 324 140 328 132 328 C124 328 120 324 122 316 C124 310 128 308 132 308 Z"
                  fill="#F3B28F"
                />

                <path
                  d="M125 316 C125 322 128 326 132 326"
                  stroke="#C9866B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M130 316 C130 323 134 327 138 327"
                  stroke="#C9866B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M136 316 C137 324 141 327 144 326"
                  stroke="#C9866B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M138 308 C142 306 146 308 148 312 C148 316 144 318 140 316 Z"
                  fill="#F6BD98"
                />
              </g>

              {/* Neck */}
              <path
                d="M184 146 L184 174 Q197 180 210 174 L210 146 Z"
                fill="#F3B28F"
              />

              <path
                d="M184 162 Q197 170 210 162 L210 170 Q197 178 184 170 Z"
                fill="#E29B78"
              />

              {/* Head */}
              <path
                d="M165 92 C165 54 229 54 229 92 L227 132 C225 152 169 152 167 132 Z"
                fill="#F6BD98"
              />

              {/* Ears */}
              <circle cx="166" cy="112" r="7.5" fill="#F1AF89" />
              <circle cx="228" cy="112" r="7.5" fill="#F1AF89" />

              {/* Hair */}
              <path
                d="M162 96 C158 64 180 44 206 42 C232 40 236 60 234 82 L236 102 C236 106 230 108 226 102 C222 94 224 78 214 74 C202 70 196 84 178 82 C168 80 164 88 162 96 Z"
                fill="#25202A"
              />

              <path
                d="M192 48 Q208 58 222 52"
                stroke="#3B3342"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Glasses */}
              <rect
                x="171"
                y="98"
                width="23"
                height="19"
                rx="6"
                fill="none"
                stroke="#292B40"
                strokeWidth="3.5"
              />

              <rect
                x="201"
                y="98"
                width="23"
                height="19"
                rx="6"
                fill="none"
                stroke="#292B40"
                strokeWidth="3.5"
              />

              <path
                d="M194 106 L201 106 M171 104 L165 102 M224 104 L230 102"
                stroke="#292B40"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Glass Glint */}
              <path
                d="M174 102 L180 102"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.8"
              />

              <path
                d="M204 102 L210 102"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.8"
              />

              {/* Eyebrows */}
              <path
                d="M174 93 Q184 91 191 95"
                stroke="#25202A"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />

              <path
                d="M203 95 Q210 91 220 93"
                stroke="#25202A"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Eyes */}
              <ellipse cx="182" cy="107" rx="3" ry="3.5" fill="#292B40" />

              <ellipse cx="212" cy="107" rx="3" ry="3.5" fill="#292B40" />

              {/* Eyelids */}
              <path
                d="M176 104 Q182 102 188 105"
                stroke="#C9866B"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />

              <path
                d="M206 105 Q212 102 218 104"
                stroke="#C9866B"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Nose */}
              <path
                d="M198 108 L195 118 L200 119"
                fill="none"
                stroke="#B9785F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Mouth */}
              <path
                d="M189 130 Q197 127 205 130"
                fill="none"
                stroke="#B9785F"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Sweat Drop */}
              <path
                d="M234 94 C236 91 239 94 239 97 C239 100 236 102 234 102 C232 102 230 100 230 97 C230 94 233 91 234 94 Z"
                fill="#818CF8"
              />

              {/* Right Arm */}
              <path
                d="M246 220 C258 245 264 270 252 292 C246 304 236 310 220 312"
                stroke="#5746DF"
                strokeWidth="26"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* Smartphone */}
              <g transform="rotate(-12 228 300)">
                <rect
                  x="204"
                  y="286"
                  width="48"
                  height="28"
                  rx="6"
                  fill="#202234"
                  stroke="#5746DF"
                  strokeWidth="1.5"
                />

                <rect
                  x="208"
                  y="290"
                  width="40"
                  height="20"
                  rx="4"
                  fill="#FFFFFF"
                />

                <rect
                  x="214"
                  y="298"
                  width="16"
                  height="4"
                  rx="2"
                  fill="#5746DF"
                />

                <rect
                  x="233"
                  y="298"
                  width="9"
                  height="4"
                  rx="2"
                  fill="#E5E5EF"
                />
              </g>

              {/* Right Hand */}
              <g>
                <path
                  d="M218 308 C224 304 232 304 246 307 C254 309 256 316 250 322 C242 328 226 328 218 322 C214 317 214 311 218 308 Z"
                  fill="#F3B28F"
                />

                <path
                  d="M224 307 Q226 314 224 322"
                  stroke="#C9866B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M231 307 Q233 314 231 323"
                  stroke="#C9866B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M238 308 Q240 315 238 324"
                  stroke="#C9866B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M245 309 Q247 316 245 324"
                  stroke="#C9866B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M215 288 C221 285 226 287 228 293 C229 298 226 303 220 304 C215 304 212 300 213 294 Z"
                  fill="#F6BD98"
                />
              </g>

              {/* Floating Pause Badge */}
              <g transform="translate(305, 65)" filter="url(#badgeShadow)">
                <circle
                  cx="26"
                  cy="26"
                  r="26"
                  fill="#FFFFFF"
                  stroke="#E8E7F8"
                  strokeWidth="2"
                />

                <circle cx="26" cy="26" r="21" fill="#F6F5FE" />

                <rect
                  x="19.5"
                  y="17.5"
                  width="4.5"
                  height="17"
                  rx="2.2"
                  fill="#5746DF"
                />

                <rect
                  x="28"
                  y="17.5"
                  width="4.5"
                  height="17"
                  rx="2.2"
                  fill="#5746DF"
                />
              </g>

              {/* Floating Dots */}
              <circle cx="95" cy="145" r="3" fill="#CFCBE8" />

              <circle cx="395" cy="170" r="3.5" fill="#CFCBE8" />

              <circle cx="430" cy="110" r="2.5" fill="#5746DF" opacity="0.4" />

              <circle cx="75" cy="250" r="2.5" fill="#5746DF" opacity="0.3" />
            </svg>
          </div>
        </div>
      </section>
    </main>
  );
}

export default TooManyRequest;
