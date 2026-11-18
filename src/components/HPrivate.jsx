
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const journey = ["Interest", "Alignment", "Conversation"];

export default function HPrivate() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      tl.from(".hprivate-header", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".hprivate-heading",
          {
            y: 35,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .from(
          ".hprivate-intro",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".hprivate-step",
          {
            y: 15,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6,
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
      id="private-preview"
      className="relative overflow-hidden bg-[#130207] text-[#F5EEE7] py-24 md:py-32"
    >
      {/* Subtle background detail */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#260506]/60 blur-[150px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="hprivate-header flex items-center justify-between border-b border-[#F5EEE7]/15 pb-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tracking-[0.18em] text-[#B79A69]">
              07
            </span>

            <span className="h-px w-8 bg-[#B79A69]" />

            <span className="text-[11px] font-medium uppercase tracking-[0.22em] md:text-xs">
              Private Access
            </span>
          </div>

          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#F5EEE7]/40 sm:block">
            The Next Conversation
          </span>
        </div>

        {/* Main message */}
        <div className="grid grid-cols-1 gap-10 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">

          <h2 className="hprivate-heading max-w-[850px] font-serif text-[clamp(3rem,5.8vw,5.8rem)] leading-[1.02] tracking-[-0.045em]">
            A conversation begins with{" "}
            <span className="text-[#B79A69]">alignment.</span>
          </h2>

          <div className="hprivate-intro max-w-[440px] lg:pb-2">
            <p className="text-base leading-[1.9] text-[#F5EEE7]/70 md:text-lg">
              For those exploring opportunities, relationships and
              possibilities connected to Europe.
            </p>

            <Link
              to="/private-access"
              className="group mt-8 inline-flex items-center gap-5 border-b border-[#B79A69]/60 pb-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 hover:border-[#B79A69] hover:text-[#B79A69] md:text-xs"
            >
              Explore Private Access

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Three-stage visual progression */}
        <div className="grid grid-cols-3 border-t border-[#F5EEE7]/15 pt-7 md:pt-9">
          {journey.map((step, index) => (
            <div
              key={step}
              className={`hprivate-step relative ${
                index === 1
                  ? "border-x border-[#F5EEE7]/15 px-4 sm:px-8"
                  : index === 2
                    ? "pl-4 sm:pl-8"
                    : "pr-4 sm:pr-8"
              }`}
            >
              <span className="mb-3 block font-mono text-[10px] tracking-[0.15em] text-[#B79A69]/65 md:text-xs">
                0{index + 1}
              </span>

              <span className="font-serif text-lg text-[#F5EEE7]/90 sm:text-2xl md:text-3xl">
                {step}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
