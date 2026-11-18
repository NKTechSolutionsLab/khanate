
import { Link } from "react-router-dom";

function HBridgeEurope() {
  return (
    <section className="overflow-hidden bg-[#E9DED4] px-6 py-20 text-[#191113] sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-360">

        {/* SECTION HEADER */}
        <div className="mb-12 flex items-center justify-between border-b border-[#191113]/15 pb-5">
          <div className="flex items-center gap-4">
            <span className="h-px w-9 bg-[#A06A52]" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A06A52] sm:text-xs">
              BEYOND BORDERS
            </span>
          </div>

          <span className="text-[10px] uppercase tracking-[0.18em] text-[#191113]/45 sm:text-xs">
            04 / BRIDGEEUROPE™
          </span>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* LEFT — EDITORIAL CONTENT */}
          <div className="relative z-10">

            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A06A52] sm:text-xs">
              THE CROSS-BORDER PLATFORM
            </span>

            <h2 className="mt-7 max-w-[650px] font-serif text-[clamp(3.1rem,5.5vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
              Where capital
              <br />
              meets
              <br />
              <span className="text-[#A06A52]">
                European opportunity.
              </span>
            </h2>

            <p className="mt-8 max-w-[460px] text-base leading-[1.85] text-[#191113]/65 md:text-lg">
              Through BridgeEurope™, KHĀNATE creates connections
              between international capital, European enterprise
              and strategic relationships.
            </p>

            {/* CTA */}
            <Link
              to="/bridge-europe"
              className="group mt-9 inline-flex items-center gap-8 border border-[#5A101C] bg-[#5A101C] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#F5EEE7] transition-all duration-300 hover:border-[#B79A69] hover:bg-[#B79A69] hover:text-[#191113] sm:mt-10"
            >
              <span>DISCOVER BRIDGEEUROPE</span>

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          {/* RIGHT — ABSTRACT VISUAL */}
          <div className="relative min-h-[320px] overflow-hidden bg-[#130207] sm:min-h-[390px] lg:min-h-[440px]">

            {/* Background atmosphere */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(90,16,28,0.45),transparent_65%)]" />

            {/* Architectural grid */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
              <div className="absolute left-[16%] top-0 h-full w-px bg-[#D8BF8E]" />
              <div className="absolute left-1/2 top-0 h-full w-px bg-[#D8BF8E]" />
              <div className="absolute right-[16%] top-0 h-full w-px bg-[#D8BF8E]" />
              <div className="absolute inset-x-0 top-1/2 h-px bg-[#D8BF8E]" />
            </div>

            {/* Top information */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-[#F5EEE7]/10 px-5 py-5 sm:px-8">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D8BF8E]">
                INTERNATIONAL
              </span>

              <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EEE7]/45">
                EUROPEAN UNION
              </span>
            </div>

            {/* Connection illustration */}
            <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 sm:inset-x-6">
              <svg
                viewBox="0 0 640 300"
                className="h-auto w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <ellipse
                  cx="320"
                  cy="150"
                  rx="254"
                  ry="95"
                  stroke="#B79A69"
                  strokeOpacity="0.13"
                />

                <ellipse
                  cx="320"
                  cy="150"
                  rx="190"
                  ry="125"
                  stroke="#B79A69"
                  strokeOpacity="0.1"
                  strokeDasharray="3 8"
                />

                <path
                  d="M75 150 C155 55 225 55 320 150 C415 245 485 245 565 150"
                  stroke="#B79A69"
                  strokeOpacity="0.65"
                  strokeWidth="1.3"
                />

                <path
                  d="M75 150 C155 245 225 245 320 150 C415 55 485 55 565 150"
                  stroke="#B79A69"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                  strokeDasharray="4 7"
                />

                {[75, 565].map((x) => (
                  <g key={x}>
                    <circle
                      cx={x}
                      cy="150"
                      r="31"
                      stroke="#B79A69"
                      strokeOpacity="0.65"
                    />
                    <circle
                      cx={x}
                      cy="150"
                      r="5"
                      fill="#D8BF8E"
                    />
                  </g>
                ))}

                <circle
                  cx="320"
                  cy="150"
                  r="83"
                  fill="#22050B"
                  stroke="#B79A69"
                  strokeOpacity="0.22"
                />

                <circle
                  cx="320"
                  cy="150"
                  r="70"
                  stroke="#B79A69"
                  strokeOpacity="0.65"
                />

                <circle
                  cx="320"
                  cy="150"
                  r="59"
                  stroke="#B79A69"
                  strokeOpacity="0.2"
                  strokeDasharray="2 5"
                />

                <text
                  x="320"
                  y="144"
                  textAnchor="middle"
                  fill="#D8BF8E"
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  BRIDGEEUROPE
                </text>

                <text
                  x="320"
                  y="164"
                  textAnchor="middle"
                  fill="#F5EEE7"
                  fillOpacity="0.55"
                  fontSize="8"
                  letterSpacing="2"
                >
                  CONNECTION
                </text>

                <circle cx="196" cy="86" r="3" fill="#D8BF8E" />
                <circle cx="444" cy="214" r="3" fill="#D8BF8E" />
              </svg>
            </div>

            {/* Bottom labels */}
            <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 border-t border-[#F5EEE7]/10 px-4 py-5 sm:px-8">
              <div>
                <span className="block text-[9px] uppercase tracking-[0.14em] text-[#F5EEE7]/40">
                  01
                </span>
                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F5EEE7]/75">
                  Capital
                </span>
              </div>

              <div className="border-x border-[#F5EEE7]/10 px-3 text-center">
                <span className="block text-[9px] uppercase tracking-[0.14em] text-[#F5EEE7]/40">
                  02
                </span>
                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#D8BF8E]">
                  Connection
                </span>
              </div>

              <div className="text-right">
                <span className="block text-[9px] uppercase tracking-[0.14em] text-[#F5EEE7]/40">
                  03
                </span>
                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F5EEE7]/75">
                  Europe
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SIGNATURE */}
        <div className="mt-12 flex items-center justify-between border-t border-[#191113]/15 pt-5">
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#191113]/45">
            CAPITAL · CONNECTIONS · OPPORTUNITY
          </span>

          <span className="font-serif text-sm italic text-[#A06A52] sm:text-base">
            BridgeEurope™
          </span>
        </div>

      </div>
    </section>
  );
}

export default HBridgeEurope;
