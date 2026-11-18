
import { Link } from "react-router-dom";

const principles = [
  {
    number: "01",
    title: "Perspective",
    description:
      "Look beyond the immediate proposition to understand the wider opportunity.",
  },
  {
    number: "02",
    title: "Alignment",
    description:
      "Bring relevant capital, capabilities and interests together.",
  },
  {
    number: "03",
    title: "Access",
    description:
      "Build meaningful connections across businesses, markets and Europe.",
  },
];

export default function HFocus() {
  return (
    <section
      id="focus-preview"
      className="relative overflow-hidden bg-[#260506] text-[#E9DED4] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">

        {/* Section heading */}
        <div className="mb-16 flex items-center justify-between border-b border-[#E9DED4]/20 pb-5">
          <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase font-medium">
            A Considered Approach
          </span>

          <span className="text-[10px] md:text-xs tracking-[0.2em] text-[#E9DED4]/50">
            02 / THE THINKING
          </span>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">

          {/* Left content */}
          <div className="lg:col-span-6 flex flex-col items-start">

            <span className="mb-7 text-xs tracking-[0.25em] uppercase text-[#92764F]">
              Beyond the Obvious
            </span>

            <h2 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.98] font-normal tracking-[-0.045em]">
              The Thinking
              <br />
              Behind
              <br />
              <span className="italic text-[#92764F]">
                Opportunity.
              </span>
            </h2>

            <p className="mt-10 max-w-[500px] text-base md:text-lg leading-[1.9] text-[#E9DED4]/70">
              Meaningful opportunities require more than capital.
              They require an understanding of the landscape,
              alignment of interests and access to the right
              relationships.
            </p>

            <Link
              to="/focus"
              className="group mt-12 inline-flex items-center gap-5 border-b border-[#E9DED4]/50 pb-3 text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:border-[#92764F] hover:text-[#92764F]"
            >
              Explore Our Approach

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>

          {/* Right content */}
          <div className="lg:col-span-6 flex flex-col justify-center">

            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.2em] text-[#E9DED4]/45">
                The Principles Behind Our Work
              </span>
            </div>

            <div className="border-t border-[#E9DED4]/25">
              {principles.map((item) => (
                <div
                  key={item.number}
                  className="group grid grid-cols-[50px_1fr] gap-5 border-b border-[#E9DED4]/25 py-9 md:py-11 transition-all duration-300"
                >
                  <span className="pt-2 text-sm tracking-wider text-[#92764F]">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-normal transition-colors duration-300 group-hover:text-[#92764F]">
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-[430px] text-base md:text-lg leading-[1.8] text-[#E9DED4]/60">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex items-center justify-between">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#E9DED4]/45">
                Perspective · Alignment · Access
              </span>

              <span className="font-serif italic text-base text-[#92764F]">
                KHĀNATE
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
