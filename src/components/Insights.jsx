import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import eumarket from "../images/market1.png";
import strategy from "../images/strategy1.png";
import geo from "../images/geo1.png";

gsap.registerPlugin(ScrollTrigger);

const insights = [
  {
    number: "02",
    title: "Why Strategic Access Matters",
    category: "STRATEGY",
    description:
      "The right relationships, local understanding and meaningful access can shape how businesses navigate new markets.",
    img: strategy,
  },
  {
    number: "03",
    title: "Riga and the Northern Corridor",
    category: "GEOGRAPHY",
    description:
      "A closer look at Riga's position within the wider Northern European commercial landscape.",
    img: geo,
  },
];

function Insights() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".insights-hero-content", {
        y: 35,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".insights-hero",
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".insights-feature-image", {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.2,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: ".insights-feature",
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".insights-feature-content", {
        x: 35,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".insights-feature",
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".insight-row", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".insights-list",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".insights-closing", {
        y: 25,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".insights-closing",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={sectionRef}
      className="overflow-hidden bg-[#F5EEE7] text-[#260506]"
    >
      {/* HERO */}
      <section className="insights-hero">
        <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-36 sm:px-10 md:pb-28 md:pt-44 lg:px-16">

          <div className="mb-20 flex items-center justify-between border-b border-[#260506]/20 pb-6 md:mb-28">
            <div className="flex items-center gap-4">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#A06A52] md:text-sm">
                KHĀNATE
              </span>
              <span className="h-px w-10 bg-[#92764F]" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#260506]/60 md:text-sm">
                Insights
              </span>
            </div>

            <span className="text-xs uppercase tracking-[0.2em] text-[#260506]/50 md:text-sm">
              01 — 03 / Perspectives
            </span>
          </div>

          <div className="insights-hero-content grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">

            <div>
              <span className="mb-8 block text-xs font-medium uppercase tracking-[0.24em] text-[#A06A52] md:text-sm">
                Understanding the landscape
              </span>

              <h1 className="max-w-[900px] font-serif text-[clamp(3.5rem,6.8vw,7rem)] leading-[0.98] tracking-[-0.045em]">
                Perspective before position.
              </h1>
            </div>

            <div className="max-w-[480px] lg:pb-3">
              <p className="text-lg leading-[1.9] text-[#260506]/75 md:text-xl">
                A considered view of the markets, relationships and
                regional developments shaping Europe's evolving
                commercial landscape.
              </p>

              <div className="mt-9 flex items-center gap-5">
                <span className="h-px w-12 bg-[#92764F]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[#92764F] md:text-sm">
                  A KHĀNATE perspective
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED PERSPECTIVE */}
      <section className="insights-feature mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

        <div className="mb-8 flex items-center justify-between border-b border-[#260506]/20 pb-5">
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#92764F] md:text-sm">
            Featured Perspective
          </span>

          <span className="text-xs uppercase tracking-[0.2em] text-[#260506]/50 md:text-sm">
            01 / Markets
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">

          <div className="insights-feature-image group relative min-h-[340px] overflow-hidden bg-[#260506] sm:min-h-[480px] lg:min-h-[600px]">
            <img
              src={eumarket}
              alt="European market perspective"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.035]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#130207]/55 via-transparent to-[#130207]/10" />

            <span className="absolute bottom-8 left-8 text-xs uppercase tracking-[0.22em] text-[#F5EEE7]/85 md:bottom-12 md:left-12 md:text-sm">
              Markets / Europe
            </span>
          </div>

          <div className="insights-feature-content flex flex-col justify-between bg-[#260506] px-8 py-10 text-[#F5EEE7] sm:px-12 sm:py-14 lg:px-14 lg:py-16">

            <div>
              <div className="mb-14 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.22em] text-[#D8BF8E] md:text-sm">
                  Market Perspective
                </span>

                <span className="font-serif text-3xl text-[#D8BF8E]/70">
                  01
                </span>
              </div>

              <h2 className="max-w-[500px] font-serif text-[clamp(2.8rem,4.5vw,4.8rem)] leading-[1.02] tracking-[-0.035em]">
                Europe Beyond the Headline
              </h2>

              <p className="mt-8 max-w-[430px] text-base leading-[1.9] text-[#F5EEE7]/75 md:text-lg">
                Beyond the daily narrative lies a wider view of the
                forces, shifts and signals shaping European markets.
              </p>
            </div>

            <div className="mt-16 flex items-center justify-between border-t border-[#F5EEE7]/20 pt-7">
              <span className="text-xs uppercase tracking-[0.2em] text-[#D8BF8E] md:text-sm">
                Featured Insight
              </span>

              <span className="font-serif text-3xl text-[#D8BF8E]">
                ↗
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* FURTHER PERSPECTIVES */}
      <section className="insights-list mx-auto max-w-[1440px] px-6 pb-28 pt-28 sm:px-10 md:pb-36 md:pt-36 lg:px-16">

        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-6 block text-xs font-medium uppercase tracking-[0.22em] text-[#A06A52] md:text-sm">
              Further Perspectives
            </span>

            <h2 className="font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[1.02] tracking-[-0.035em]">
              Beyond the obvious.
            </h2>
          </div>

          <span className="text-xs uppercase tracking-[0.2em] text-[#260506]/50 sm:pb-3 md:text-sm">
            Strategy / Geography
          </span>
        </div>

        <div className="border-t border-[#260506]/25">

          {insights.map((item) => (
            <article
              key={item.number}
              className="insight-row group grid grid-cols-[55px_1fr] gap-5 border-b border-[#260506]/20 py-9 sm:grid-cols-[70px_210px_1fr_35px] sm:items-center sm:gap-8 sm:py-11 lg:grid-cols-[85px_260px_1fr_45px] lg:gap-12"
            >

              <span className="pt-1 font-serif text-3xl text-[#A06A52] sm:pt-0 sm:text-4xl">
                {item.number}
              </span>

              <div className="col-start-2 row-span-2 aspect-[4/3] overflow-hidden bg-[#260506] sm:col-start-auto sm:row-span-1 sm:aspect-[1.5/1]">
                <img
                  src={item.img}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="col-start-2 sm:col-start-auto">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#A06A52] md:text-sm">
                  {item.category}
                </span>

                <h3 className="mt-4 max-w-[600px] font-serif text-[clamp(1.9rem,3.2vw,3.2rem)] leading-[1.1] tracking-[-0.025em] transition-colors duration-300 group-hover:text-[#A06A52]">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-[580px] text-base leading-[1.85] text-[#260506]/70 md:text-lg">
                  {item.description}
                </p>
              </div>

              <span className="hidden justify-self-end font-serif text-3xl text-[#92764F] transition-transform duration-300 group-hover:translate-x-1 sm:block">
                ↗
              </span>

            </article>
          ))}

        </div>
      </section>

      {/* CLOSING */}
      <section className="insights-closing bg-[#260506] text-[#F5EEE7]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_auto] lg:items-end">

            <div>
              <span className="mb-8 block text-xs font-medium uppercase tracking-[0.24em] text-[#D8BF8E] md:text-sm">
                Beyond Perspective
              </span>

              <h2 className="max-w-[850px] font-serif text-[clamp(3.2rem,6vw,6.2rem)] leading-[1.02] tracking-[-0.04em]">
                Understanding creates a different kind of opportunity.
              </h2>
            </div>

            <Link
              to="/private-access"
              className="group inline-flex w-fit items-center gap-6 border-b border-[#F5EEE7]/40 pb-4 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-300 hover:border-[#D8BF8E] hover:text-[#D8BF8E] md:text-sm"
            >
              Begin a Conversation

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

          </div>

          <div className="mt-24 flex flex-col gap-5 border-t border-[#F5EEE7]/20 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-serif text-base tracking-[0.2em]">
              KHĀNATE
            </span>

            <span className="text-xs uppercase tracking-[0.2em] text-[#F5EEE7]/50 md:text-sm">
              Markets · Strategy · Geography
            </span>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Insights;
