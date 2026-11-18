
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const opportunities = [
  {
    number: "01",
    category: "REAL ESTATE",
    title: "Beyond the familiar.",
    description: "Property. Development. Long-term potential.",
  },
  {
    number: "02",
    category: "INFRASTRUCTURE",
    title: "Building what comes next.",
    description: "Strategic projects. New possibilities.",
  },
  {
    number: "03",
    category: "INDUSTRIALS",
    title: "The future of enterprise.",
    description: "Expansion. Modernisation. Transformation.",
  },
];

export default function HOpportunities() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll(".opp-home-reveal"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="opportunities-preview"
      className="relative overflow-hidden bg-[#260506] text-[#E9DED4] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">

        {/* SECTION HEADER */}
        <div className="opp-home-reveal mb-16 flex items-center justify-between border-b border-[#E9DED4]/20 pb-5">
          <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase font-medium">
            A European Perspective
          </span>

          <span className="text-[10px] md:text-xs tracking-[0.2em] text-[#E9DED4]/50">
            04 / OPPORTUNITIES
          </span>
        </div>

        {/* MAIN INTRODUCTION */}
        <div className="opp-home-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 lg:items-end">

          <div className="lg:col-span-8">

            <span className="mb-7 block text-xs tracking-[0.25em] uppercase text-[#92764F]">
              An Expanding Horizon
            </span>

            <h2 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.98] font-normal tracking-[-0.045em]">
              Where opportunity
              <br />
              takes
              <span className="italic text-[#92764F]">
                shape.
              </span>
            </h2>

          </div>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="max-w-[440px] text-base md:text-lg leading-[1.9] text-[#E9DED4]/70">
              Across Europe, different sectors hold different
              possibilities. Some are waiting to be discovered.
            </p>
          </div>

        </div>

        {/* THREE OPPORTUNITY AREAS */}
        <div className="opp-home-reveal mt-20 border-t border-[#E9DED4]/25">

          <div className="grid grid-cols-1 md:grid-cols-3">

            {opportunities.map((item, index) => (
              <article
                key={item.number}
                className={`
                  group py-9 md:py-11
                  ${index === 0 ? "md:pr-8 lg:pr-12" : ""}
                  ${index === 1 ? "md:px-8 lg:px-12 md:border-l border-[#E9DED4]/20" : ""}
                  ${index === 2 ? "md:pl-8 lg:pl-12 md:border-l border-[#E9DED4]/20" : ""}
                  ${index !== 0 ? "border-t border-[#E9DED4]/20 md:border-t-0" : ""}
                `}
              >

                <div className="flex items-center gap-4">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#92764F]">
                    {item.number}
                  </span>

                  <span className="h-px w-7 bg-[#92764F]/60" />

                  <span className="text-[10px] md:text-xs tracking-[0.2em] text-[#E9DED4]/50 uppercase">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-10 min-h-[2.2em] font-serif text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.05] font-normal tracking-[-0.035em] transition-colors duration-300 group-hover:text-[#92764F]">
                  {item.title}
                </h3>

                <p className="mt-5 text-base md:text-lg leading-[1.8] text-[#E9DED4]/60">
                  {item.description}
                </p>

                <div className="mt-9 h-px w-10 bg-[#92764F]/60 transition-all duration-500 group-hover:w-20" />

              </article>
            ))}

          </div>
        </div>

        {/* PAGE TRANSITION */}
        <div className="opp-home-reveal mt-10 border-t border-[#E9DED4]/20 pt-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <p className="font-serif text-xl md:text-2xl text-[#E9DED4]/85">
              There is more to discover.
            </p>

            <Link
              to="/opportunities"
              className="group inline-flex items-center gap-5 border-b border-[#92764F]/60 pb-3 text-xs tracking-[0.2em] uppercase transition-colors duration-300 hover:text-[#92764F]"
            >
              Explore Opportunities

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
