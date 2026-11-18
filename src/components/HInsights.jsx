
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const perspectives = [
  {
    number: "01",
    category: "MARKETS",
    title: "Look beyond the headlines.",
  },
  {
    number: "02",
    category: "STRATEGIC ACCESS",
    title: "Understand the power of connection.",
  },
  {
    number: "03",
    category: "REGIONAL SHIFTS",
    title: "Recognise where change is taking shape.",
  },
];

export default function HInsights() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      timeline
        .from(".insights-heading", {
          y: 35,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        })
        .from(
          ".insights-intro",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.55"
        )
        .from(
          ".insights-line-desktop",
          {
            scaleX: 0,
            duration: 1.1,
            ease: "power2.inOut",
          },
          "-=0.35"
        )
        .from(
          ".insights-line-mobile",
          {
            scaleY: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          "-=0.9"
        )
        .from(
          ".insights-step",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
            stagger: 0.2,
            ease: "power3.out",
          },
          "-=0.65"
        )
        .from(
          ".insights-cta",
          {
            y: 15,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="insights-preview"
      className="relative overflow-hidden bg-[#F5EEE7] text-[#260506] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">

        {/* Section introduction */}
        <div className="mb-16 flex items-center justify-between border-b border-[#260506]/20 pb-5 md:mb-24">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#92764F] md:text-xs">
            A Wider Perspective
          </span>

          <span className="text-[10px] uppercase tracking-[0.2em] text-[#260506]/50 md:text-xs">
            06 / The Viewpoint
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16">

          <h2 className="insights-heading max-w-[760px] font-serif text-[clamp(2.8rem,5.3vw,5.3rem)] leading-[1.04] tracking-[-0.04em]">
            Every opportunity has a wider story.
          </h2>

          <p className="insights-intro max-w-[420px] text-base leading-[1.85] text-[#260506]/70 md:pb-2 md:text-lg">
            Markets evolve. Relationships shift. New possibilities emerge.
            Understanding the bigger picture changes how we see what comes next.
          </p>

        </div>

        {/* Connected perspective journey */}
        <div className="relative mt-20 md:mt-28">

          {/* Desktop connecting line */}
          <div className="insights-line-desktop absolute left-[7px] right-[7px] top-[5px] hidden h-px origin-left bg-[#92764F]/50 md:block" />

          {/* Mobile connecting line */}
          <div className="insights-line-mobile absolute bottom-3 left-[5px] top-[5px] w-px origin-top bg-[#92764F]/50 md:hidden" />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">

            {perspectives.map((item, index) => (
              <div
                key={item.number}
                className="insights-step relative pl-8 md:pl-0 md:pt-10"
              >
                {/* Journey marker */}
                <span className="absolute left-0 top-[5px] z-10 h-[11px] w-[11px] rounded-full border border-[#92764F] bg-[#F5EEE7] md:top-0" />

                <div className="flex items-center gap-4 md:mb-7">
                  <span className="font-serif text-xl text-[#A06A52]">
                    {item.number}
                  </span>

                  <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#92764F] md:text-[10px]">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-3 max-w-[310px] font-serif text-2xl leading-snug tracking-[-0.02em] md:mt-0 md:text-3xl">
                  {item.title}
                </h3>
              </div>
            ))}

          </div>
        </div>

        {/* Closing transition */}
        <div className="insights-cta mt-16 flex flex-col gap-6 border-t border-[#260506]/20 pt-7 sm:flex-row sm:items-center sm:justify-between md:mt-24">

          <p className="font-serif text-xl text-[#260506]/75 md:text-2xl">
            The perspective behind the possibility.
          </p>

          <Link
            to="/insights"
            className="group inline-flex w-fit items-center gap-5 border-b border-[#260506]/40 pb-3 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 hover:border-[#A06A52] hover:text-[#A06A52] md:text-xs"
          >
            Discover More

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>

        </div>

      </div>
    </section>
  );
}
