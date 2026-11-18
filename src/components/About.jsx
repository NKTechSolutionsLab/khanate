
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import about from "../images/about112.png";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const introItems = section.querySelectorAll(".about-intro-item");
      const thesisItems = section.querySelectorAll(".about-thesis-item");
      const thesisImage = section.querySelector(".about-thesis-image");
      const thesisOverlay = section.querySelector(".about-thesis-overlay");
      const modelItems = section.querySelectorAll(".about-model-item");
      const closing = section.querySelector(".about-closing");

      gsap.set(introItems, { opacity: 0, y: 35 });
      gsap.set(thesisItems, { opacity: 0, y: 30 });
      gsap.set(thesisImage, { scale: 1.08 });
      gsap.set(thesisOverlay, { opacity: 0.35 });
      gsap.set(modelItems, { opacity: 0, y: 25 });
      gsap.set(closing, { opacity: 0, y: 25 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });

      tl.to(introItems, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      })
        .to(
          thesisItems,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .to(
          thesisImage,
          {
            scale: 1,
            duration: 1.5,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .to(
          thesisOverlay,
          {
            opacity: 0.05,
            duration: 1,
            ease: "power2.out",
          },
          "-=1.15"
        )
        .to(
          modelItems,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.35"
        )
        .to(
          closing,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.25"
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="overflow-hidden bg-[#F0E7DE] text-[#191113]">
      <div className="mx-auto max-w-360 px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">

        {/* SECTION HEADER */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-[#B79A69]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A06A52] md:text-xs">
              THE HOUSE
            </span>
          </div>

          
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">

          {/* LEFT — INTRODUCTION */}
          <div className="max-w-xl">
            <h2 className="font-serif text-[clamp(2.8rem,5.3vw,5.3rem)] font-medium leading-[1.02] tracking-[-0.045em]">
              A considered
              <br />
              approach to
              <br />
              <span className="text-[#A06A52]">
                opportunity.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-[1.85] text-[#191113]/65 md:text-lg">
              KHĀNATE operates at the intersection of
              international capital, European enterprise
              and strategic relationships — bringing
              context and perspective to opportunities
              with long-term potential.
            </p>

            {/* CTA */}
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-6 border-b border-[#A06A52]/60 pb-3 text-[10px] font-bold uppercase tracking-[0.19em] transition-colors duration-300 hover:border-[#260506] hover:text-[#A06A52] md:text-xs"
            >
              DISCOVER THE HOUSE

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          {/* RIGHT — IMAGE */}
          <div className="relative">
            <div className="relative aspect-[1.2/1] overflow-hidden sm:aspect-[1.35/1]">
              <img
                src={about}
                alt="KHĀNATE"
                className="h-full w-full object-cover object-[58%_center]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#130207]/45 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/20 bg-[#130207]/55 px-5 py-4 backdrop-blur-[3px] sm:px-7">
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/85 md:text-[10px]">
                  PRIVATE CAPITAL · EUROPE
                </span>

                <span className="font-mono text-[9px] tracking-wider text-white/55 md:text-[10px]">
                  KHĀNATE
                </span>
              </div>
            </div>

            {/* IMAGE DETAIL */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.16em] text-[#191113]/45 md:text-[10px]">
                PERSPECTIVE · ALIGNMENT · ACCESS
              </span>

              <span className="h-px w-12 bg-[#B79A69]" />
            </div>
          </div>

        </div>

        {/* BOTTOM BRAND LINE */}
        <div className="mt-16 border-t border-[#191113]/15 pt-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#191113]/55 md:text-xs">
            PRIVATE CAPITAL · STRATEGIC ACCESS · EUROPE
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;
