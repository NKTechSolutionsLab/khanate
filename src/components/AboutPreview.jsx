import { Link } from "react-router-dom";
import about from "../images/about111.png";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Principal from "./Principal";

gsap.registerPlugin(ScrollTrigger);

const standards = [
  {
    number: "01",
    title: "RELEVANCE",
    text: "Over volume.",
  },
  {
    number: "02",
    title: "PERSPECTIVE",
    text: "Before action.",
  },
  {
    number: "03",
    title: "CREDIBILITY",
    text: "Evidence matters.",
  },
  {
    number: "04",
    title: "ALIGNMENT",
    text: "The right counterparties.",
  },
  {
    number: "05",
    title: "DISCRETION",
    text: "Privacy with purpose.",
  },
  {
    number: "06",
    title: "STEWARDSHIP",
    text: "Reputation is an asset.",
  },
];
function AboutPreview() {

  const countries = [
    { flag: "🇮🇳", name: "India", status: "Mentioned" },
    { flag: "🇦🇪", name: "UAE", status: "Mentioned" },
    { flag: "🇦🇺", name: "Australia", status: "Mentioned" },
    { flag: "🇬🇧", name: "United Kingdom", status: "Demo" },
    { flag: "🇩🇪", name: "Germany", status: "Demo" },
    { flag: "🇸🇬", name: "Singapore", status: "Demo" },
  ];

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const heroRef = useRef(null);
  const wordmarkRef = useRef(null);
  const manifestoRef = useRef(null);
  const copyRef = useRef(null);
  const principlesRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const principles = principlesRef.current.filter(Boolean);

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
      });

      heroTl
        .fromTo(
          headerRef.current,
          {
            opacity: 0,
            y: 15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power3.out",
          }
        )
        .fromTo(
          wordmarkRef.current,
          {
            opacity: 0,
            x: 50,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1.1,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .fromTo(
          manifestoRef.current,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.7"
        )
        .fromTo(
          copyRef.current,
          {
            opacity: 0,
            y: 22,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.45"
        );

      gsap.fromTo(
        principles,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: principles[0],
            start: "top 88%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);



  return (
    <>
      <section
        ref={sectionRef}
        id="about"
        className="overflow-hidden bg-[#F0E7DE] text-[#191113] my-10"
      >
        <div className="mx-auto max-w-360">

          {/* =========================================================
            01 — INSTITUTIONAL INTRO
        ========================================================== */}

          <div className="border-b border-[#191113]/15">

            <div className="px-6 py-8 sm:px-8 lg:px-12 lg:py-10 xl:px-16">

              {/* HEADER LINE */}

              <div className="about-intro-item flex items-center justify-between">

                <div className="flex items-center gap-4">



                  <span className="h-px w-10 bg-[#B79A69]" />

                  {/* SUBHEADING / SECTION LABEL +20% */}

                  <span className="text-[18px] font-semibold uppercase tracking-[0.24em]">
                    ABOUT KHĀNATE
                  </span>

                </div>

                <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#191113]/70 sm:block">
                  PRIVATE CAPITAL · STRATEGIC ACCESS · EUROPE
                </span>

              </div>


              {/* MAIN STATEMENT */}

              <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_280px] lg:gap-20">

                {/* PRIMARY HEADING — UNCHANGED */}

                <h2
                  className="
                  about-intro-item
                  max-w-215
                  font-serif
                  text-[3rem]
                  font-medium
                  leading-[0.91]
                  tracking-[-0.05em]
                  sm:text-[4.3rem]
                  lg:text-[5.15rem]
                "
                >
                  KHĀNATE is built
                  <br />
                  around
                  <span className="text-[#A06A52]">
                    {" "}
                    access.
                  </span>
                </h2>


                <div className="about-intro-item self-end border-l border-[#191113]/15 pl-6">

                  {/* SUBHEADING +20% */}

                  <span className="text-[16px] font-semibold uppercase tracking-[0.2em] text-[#A06A52]">
                    THE HOUSE
                  </span>

                  {/* DESCRIPTION +20% */}

                  <p className="mt-5 text-[18px] leading-[1.8] text-[#191113]/65 sm:text-[19px]">
                    KHĀNATE brings together capital, intelligence and
                    relationships where there is a credible basis for
                    long-term alignment and real-world opportunity.
                  </p>

                </div>

              </div>


              {/* SECONDARY POSITIONING */}

              <div className="about-intro-item mt-14 max-w-190 border-t border-[#191113]/12 pt-6">

                <div className="grid gap-5 sm:grid-cols-[130px_1fr]">

                  {/* SUBHEADING +20% */}

                  <span className="text-[15px] font-semibold uppercase tracking-[0.2em] text-[#191113]/70">
                    POSITION
                  </span>

                  {/* DESCRIPTION +20% */}

                  <p className="text-[17px] leading-[1.75] text-[#191113]/65 md:text-[18px]">
                    A strategic platform connecting international
                    capital, European businesses, strategic partners
                    and relevant opportunities across borders.
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* =========================================================
            02 — MAROON THESIS
        ========================================================== */}

          <div className="bg-[#260506] text-white">

            <div className="px-6 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">

              {/* THESIS HEADER */}

              <div className="about-thesis-item flex items-center gap-4">

                <span className="h-px w-10 bg-[#B79A69]" />

                {/* SUBHEADING +20% */}

                <span className="text-[16px] font-semibold uppercase tracking-[0.24em] text-[#B79A69]">
                  THE THESIS
                </span>

              </div>


              {/* LARGE THESIS */}

              <div className="mt-9 grid gap-12 lg:grid-cols-[1fr_330px] lg:items-end lg:gap-20">

                <div className="about-thesis-item">

                  {/* PRIMARY HEADING — UNCHANGED */}

                  <h3
                    className="
                    max-w-180
                    font-serif
                    text-[2.9rem]
                    leading-[0.96]
                    tracking-[-0.045em]
                    sm:text-[4rem]
                    lg:text-[4.55rem]
                  "
                  >
                    Opportunity is not simply
                    <br />
                    what you find.
                    <br />

                    <span className="text-[#B79A69]">
                      It is what you can reach.
                    </span>
                  </h3>

                </div>


                <div className="about-thesis-item">

                  {/* SUBHEADING +20% */}

                  <span className="text-[15px] font-semibold uppercase tracking-[0.2em] text-white/55">
                    OUR POINT OF VIEW
                  </span>

                  {/* DESCRIPTION +20% */}

                  <p className="mt-5 text-[18px] leading-[1.8] text-white/55 sm:text-[18px]">
                    The value of an opportunity is inseparable from
                    the quality of the network, context and access
                    surrounding it.
                  </p>

                </div>

              </div>


              {/* IMAGE FRAME */}

              <div
                className="
                about-thesis-item
                relative
                mt-14
                overflow-hidden
                border
                border-white/15
              "
              >

                <div className="relative aspect-[2.15/1] w-full">

                  <img
                    src={about}
                    alt="KHĀNATE"
                    aria-hidden="true"
                    className="
                    about-thesis-image
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                    object-[58%_center]
                    grayscale-[12%]
                  "
                  />

                  <div
                    className="
  about-thesis-image
  absolute
  inset-0
  h-full
  w-full
  object-cover
  object-[58%_center]
  grayscale-[8%]
"
                  />


                  {/* IMAGE FRAME INFORMATION */}

                  <div className="absolute inset-x-0 bottom-0 border-t border-white/20 bg-[#130207]/60 px-5 py-4 backdrop-blur-[3px] sm:px-7">

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-3">

                        <span className="h-px w-8 bg-[#B79A69]" />

                        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                          EUROPE · GLOBAL
                        </span>

                      </div>

                      <span className="hidden text-[11px] font-mono tracking-[0.16em] text-white/30 sm:block">
                        KHĀNATE
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>


          {/* =========================================================
            03 — WHITE OPERATING MODEL
        ========================================================== */}

          <div className="bg-[#F0E7DE]">

            <div className="px-6 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-18 xl:px-16">

              {/* MODEL HEADER */}

              <div className="about-model-item flex flex-col justify-between gap-7 sm:flex-row sm:items-end">

                <div>

                  {/* SUBHEADING +20% */}

                  <span className="text-[16px] font-semibold uppercase tracking-[0.24em] text-[#A06A52]">
                    THE KHĀNATE MODEL
                  </span>

                  {/* PRIMARY HEADING — UNCHANGED */}

                  <h3
                    className="
                    mt-5
                    max-w-145
                    font-serif
                    text-[2.35rem]
                    leading-[1]
                    tracking-[-0.035em]
                    sm:text-[3rem]
                  "
                  >
                    Four forces behind
                    <br />
                    meaningful access.
                  </h3>

                </div>

                {/* SUBHEADING +20% */}

                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#191113]">
                  HOW THE PLATFORM WORKS
                </span>

              </div>


              {/* CONNECTOR */}

              <div className="about-model-item mt-14 hidden items-center lg:flex">

                <span className="h-2 w-2 rounded-full bg-[#A06A52]" />

                <span className="h-px flex-1 bg-[#191113]/18" />

                <span className="h-2 w-2 rounded-full bg-[#A06A52]" />

                <span className="h-px flex-1 bg-[#191113]/18" />

                <span className="h-2 w-2 rounded-full bg-[#A06A52]" />

                <span className="h-px flex-1 bg-[#191113]/18" />

                <span className="h-2 w-2 rounded-full bg-[#A06A52]" />

              </div>


              {/* MODEL ITEMS */}

              <div className="mt-2 grid border-t border-[#191113]/15 lg:grid-cols-4 lg:border-t-0">

                {/* 01 — CAPITAL */}

                <div
                  className="
                  about-model-item
                  border-b
                  border-[#191113]/15
                  py-7
                  lg:border-b-0
                  lg:border-r
                  lg:pr-8
                "
                >

                  <div className="flex items-center justify-between">

                    <span className="font-mono text-[15px] tracking-[0.15em] text-[#A06A52]">
                      01
                    </span>

                    {/* SUBHEADING +20% */}

                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#191113]/70">
                      CAPITAL
                    </span>

                  </div>

                  {/* SECONDARY HEADING +20% */}

                  <h4 className="mt-6 font-serif text-[35px]">
                    Capital
                  </h4>

                  {/* DESCRIPTION +20% */}

                  <p className="mt-3 text-[18px] leading-[1.7] text-[#191113]/80">
                    Relevant capital connected with credible
                    European opportunities.
                  </p>

                </div>


                {/* 02 — INTELLIGENCE */}

                <div
                  className="
                  about-model-item
                  border-b
                  border-[#191113]/15
                  py-7
                  lg:border-b-0
                  lg:border-r
                  lg:px-8
                "
                >

                  <div className="flex items-center justify-between">

                    <span className="font-mono text-[15px] tracking-[0.15em] text-[#A06A52]">
                      02
                    </span>

                    {/* SUBHEADING +20% */}

                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#191113]/70">
                      CONTEXT
                    </span>

                  </div>

                  {/* SECONDARY HEADING +20% */}

                  <h4 className="mt-6 font-serif text-[35px]">
                    Intelligence
                  </h4>

                  {/* DESCRIPTION +20% */}

                  <p className="mt-3 text-[18px] leading-[1.7] text-[#191113]/80">
                    Understanding markets, people and strategic
                    conditions before action.
                  </p>

                </div>


                {/* 03 — RELATIONSHIPS */}

                <div
                  className="
                  about-model-item
                  border-b
                  border-[#191113]/15
                  py-7
                  lg:border-b-0
                  lg:border-r
                  lg:px-8
                "
                >

                  <div className="flex items-center justify-between">

                    <span className="font-mono text-[15px] tracking-[0.15em] text-[#A06A52]">
                      03
                    </span>

                    {/* SUBHEADING +20% */}

                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#191113]/70">
                      ACCESS
                    </span>

                  </div>

                  {/* SECONDARY HEADING +20% */}

                  <h4 className="mt-6 font-serif text-[35px]">
                    Relationships
                  </h4>

                  {/* DESCRIPTION +20% */}

                  <p className="mt-3 text-[18px] leading-[1.7] text-[#191113]/80">
                    Strategic connections where relevance and
                    alignment are clear.
                  </p>

                </div>


                {/* 04 — OPPORTUNITY */}

                <div className="about-model-item py-7 lg:pl-8">

                  <div className="flex items-center justify-between">

                    <span className="font-mono text-[15px] tracking-[0.15em] text-[#A06A52]">
                      04
                    </span>

                    {/* SUBHEADING +20% */}

                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#191113]/70">
                      OUTCOME
                    </span>

                  </div>

                  {/* SECONDARY HEADING +20% */}

                  <h4 className="mt-6 font-serif text-[35px]">
                    Opportunity
                  </h4>

                  {/* DESCRIPTION +20% */}

                  <p className="mt-3 text-[18px] leading-[1.7] text-[#191113]/80">
                    Moving relationships toward opportunities
                    with long-term potential.
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* =========================================================
            04 — MAROON CLOSING BAND
        ========================================================== */}

          <div
            className="
            about-closing
            bg-[#260506]
            px-6
            py-11
            text-white
            sm:px-8
            sm:py-14
            lg:px-12
            lg:py-16
            xl:px-16
          "
          >

            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">

              <div>

                {/* SUBHEADING +20% */}

                <span className="text-[16px] font-semibold uppercase tracking-[0.24em] text-[#B79A69]">
                  THE HOUSE
                </span>

                {/* PRIMARY HEADING — UNCHANGED */}

                <p
                  className="
                  mt-5
                  max-w-180
                  font-serif
                  text-[2.35rem]
                  leading-[1]
                  tracking-[-0.035em]
                  sm:text-[3rem]
                  lg:text-[3.4rem]
                "
                >
                  Access is not the destination.
                  <br />

                  <span className="text-[#B79A69]">
                    It is the infrastructure.
                  </span>

                </p>

              </div>


              <a
                href="#focus"
                className="
                group
                inline-flex
                w-fit
                items-center
                gap-4
                border
                border-[#B79A69]/60
                px-6
                py-4
                text-[10px]
                font-bold
                uppercase
                tracking-[0.2em]
                transition-all
                duration-300
                hover:border-[#B79A69]
                hover:bg-[#B79A69]
                hover:text-[#130207]
              "
              >
                EXPLORE OUR APPROACH

                <span
                  className="
                  text-[16px]
                  font-light
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
                >
                  →
                </span>

              </a>

            </div>

          </div>

        </div>
      </section>
      <section
        ref={sectionRef}
        id="khanate-standard"
        className="relative overflow-hidden bg-[#260506] text-[#F1E7DC]"
      >
        {/* subtle background atmosphere */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-10%] top-[28%] h-[500px] w-[500px] rounded-full bg-[#5A101C]/10 blur-[140px]" />

          <div className="absolute right-[-5%] top-[8%] h-[450px] w-[450px] rounded-full bg-[#B79A69]/[0.025] blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">

          {/* =====================================================
            SECTION HEADER
        ===================================================== */}
          <div
            ref={headerRef}
            className="flex items-center justify-between border-b border-[#E8DDD3]/10 pb-5"
          >
            <div className="flex items-center gap-4">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#B79A69]">
                05
              </span>

              <span className="h-px w-9 bg-[#B79A69]" />

              <span className="text-[18px] font-semibold uppercase tracking-[0.24em] text-[#E8DDD3]/85">
                THE KHĀNATE STANDARD
              </span>
            </div>

            <span className="hidden text-[12px] uppercase tracking-[0.2em] text-[#D4C3BA]/30 sm:block">
              HOUSE PRINCIPLES
            </span>
          </div>

          {/* =====================================================
            HERO / BRAND STATEMENT
        ===================================================== */}
          <div
            ref={heroRef}
            className="relative grid min-h-[620px] gap-14 py-20 sm:min-h-[660px] sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-20 lg:py-28"
          >
            {/* LEFT — BRAND MANIFESTO */}
            <div
              ref={manifestoRef}
              className="relative z-10"
            >
              <div className="flex items-center gap-4">
                <span className="h-px w-11 bg-[#B79A69]" />

                <span className="text-[16px] font-semibold uppercase tracking-[0.28em] text-[#B79A69]">
                  THE HOUSE PRINCIPLES
                </span>
              </div>

              <h2 className="mt-8 max-w-[850px] font-serif text-[4rem] font-medium leading-[0.86] tracking-[-0.06em] sm:text-[5.5rem] md:text-[6.5rem] lg:text-[7.2rem] xl:text-[8rem]">
                Selectivity
                <br />
                is a{" "}
                <span className="text-[#B79A69]">
                  discipline.
                </span>
              </h2>

              <div className="mt-10 flex items-center gap-4">
                <span className="font-serif text-[18px] text-[#B79A69]">
                  K
                </span>

                <span className="h-px w-12 bg-[#B79A69]/50" />

                <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#B79A69]/70">
                  KHĀNATE
                </span>
              </div>
            </div>

            {/* RIGHT — PHILOSOPHY */}
            <div
              ref={copyRef}
              className="relative z-10 flex h-full items-end lg:pb-8"
            >
              <div className="max-w-[480px] lg:ml-auto">

                <div className="mb-7 flex items-center justify-between border-b border-[#E8DDD3]/10 pb-5">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#D4C3BA]/45">
                    HOW WE OPERATE
                  </span>

                  <span className="font-mono text-[12px] tracking-[0.15em] text-[#B79A69]/55">
                    05 / 06
                  </span>
                </div>

                <p className="max-w-[450px] font-serif text-[1.8rem] leading-[1.05] tracking-[-0.03em]  text-[#D4C3BA]/50 sm:text-[2.15rem] lg:text-[2.5rem]">
                  Not every opportunity deserves attention.
                  <span className="text-[#F1E7DC]/90">
                    {" "}The right ones deserve depth.
                  </span>
                </p>

                <p className="mt-7 max-w-[390px] lg:text-[21px] leading-[1.8] text-[#F1E7DC] sm:text-[15px]">
                  These principles shape how KHĀNATE evaluates opportunities,
                  relationships and long-term reputation.
                </p>

                <div className="mt-12 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#B79A69]/60" />

                  <span className="text-[10px] lg:text-[20px] uppercase tracking-[0.2em] text-[#D4C3BA]/45">
                    THE STANDARD OF THE HOUSE
                  </span>
                </div>
              </div>
            </div>

            {/* LARGE BACKGROUND WORDMARK
              Kept safely behind the layout and far enough away
              from the actual content so nothing overlaps. */}
            <div
              ref={wordmarkRef}
              className="pointer-events-none absolute bottom-[5%] right-[-3%] hidden select-none lg:block"
            >
              <span className="font-serif text-[15vw] leading-none tracking-[-0.09em] text-[#F1E7DC]/[0.025]">
                KHĀNATE
              </span>
            </div>
          </div>

          {/* =====================================================
            PRINCIPLES
        ===================================================== */}
          <div className="border-t border-[#E8DDD3]/10">

            {/* principles heading */}
            <div className="flex flex-col gap-4 py-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[16px] font-semibold uppercase tracking-[0.24em] text-[#B79A69]">
                  THE HOUSE CODE
                </span>

                <p className="mt-3 font-serif text-[1.55rem] leading-[1.05] tracking-[-0.025em] text-[#F1E7DC]/80 sm:text-[1.8rem]">
                  Six principles. One standard.
                </p>
              </div>

              <span className="text-[11px] uppercase tracking-[0.18em] text-[#D4C3BA]/35 sm:text-right">
                RELEVANCE · PERSPECTIVE · CREDIBILITY · ALIGNMENT · DISCRETION ·
                STEWARDSHIP
              </span>
            </div>

            {/* clean principle list */}
            <div className="border-t border-[#E8DDD3]/10">

              {standards.map((standard, index) => (
                <article
                  key={standard.number}
                  ref={(el) => {
                    principlesRef.current[index] = el;
                  }}
                  className="group border-b border-[#E8DDD3]/10 last:border-b-0"
                >
                  <div className="grid min-h-[145px] items-center gap-5 py-7 sm:grid-cols-[60px_190px_1fr_30px] sm:gap-8 sm:py-8 lg:min-h-[155px] lg:grid-cols-[70px_240px_1fr_35px] lg:gap-10">

                    {/* number */}
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#B79A69]/60 transition-colors duration-300 group-hover:text-[#B79A69]">
                      {standard.number}
                    </span>

                    {/* title */}
                    <div className="flex items-center gap-3">
                      <span className="h-px w-7 shrink-0 bg-[#B79A69]/35 transition-all duration-500 group-hover:w-10 group-hover:bg-[#B79A69]" />

                      <h3 className="lg:text-[2rem]  font-semibold uppercase tracking-[0.23em] text-[#D4C3BA]/65 transition-colors duration-300 group-hover:text-[#D8BF8E] sm:text-[1.5em]">
                        {standard.title}
                      </h3>
                    </div>

                    {/* statement */}
                    <p className="font-serif text-[1.65rem] w-full leading-none tracking-[-0.025em] text-[#F1E7DC]/85 transition-transform duration-500 group-hover:translate-x-1 sm:text-[1.9rem] lg:text-[2.1rem] lg:mx-20">
                      {standard.text}
                    </p>

                    {/* arrow */}
                    <span className="hidden text-[14px] text-[#D4C3BA]/15 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B79A69] sm:block">
                      ↗
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Principal />
      <section className="overflow-hidden border-y border-[#191113]/15 bg-[#F0E7DE] text-[#191113] py-12 md:py-16">

        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

          {/* HEADER */}
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.22em] text-[#A06A52]">
                International Reach
              </span>

              <h3 className="font-serif text-[clamp(2rem,3.5vw,3.5rem)] leading-none tracking-[-0.035em]">
                Across borders. Beyond markets.
              </h3>
            </div>

            <span className="text-[10px] uppercase tracking-[0.16em] text-[#191113]/45">
              Selected Country Connections
            </span>

          </div>

          {/* COUNTRY MARQUEE */}
          <div className="relative overflow-hidden border-y border-[#191113]/15 py-7">

            <div className="country-marquee-track flex w-max">

              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 items-center"
                >
                  {countries.map((country, index) => (
                    <div
                      key={`${copy}-${country.name}`}
                      className="flex shrink-0 items-center gap-5 px-7 sm:px-10"
                    >

                      <span className="text-4xl sm:text-5xl">
                        {country.flag}
                      </span>

                      <div className="flex flex-col gap-2">
                        <span className="font-serif text-xl sm:text-2xl">
                          {country.name}
                        </span>

                        <span
                          className={`text-[9px] font-semibold uppercase tracking-[0.18em] ${country.status === "Demo"
                              ? "text-[#A06A52]"
                              : "text-[#191113]/45"
                            }`}
                        >
                          {country.status === "Demo"
                            ? "Demo · Confirm"
                            : "Call Mention"}
                        </span>
                      </div>

                      <span className="ml-5 h-10 w-px bg-[#191113]/15 sm:ml-10" />

                    </div>
                  ))}
                </div>
              ))}

            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#191113]/45">
              Connecting markets and relationships
            </span>

            <span className="text-[10px] uppercase tracking-[0.16em] text-[#A06A52]">
              Draft · Client confirmation required
            </span>
          </div>

        </div>

        <style>{`
    @keyframes country-marquee {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    .country-marquee-track {
      animation: country-marquee 32s linear infinite;
    }

    .country-marquee-track:hover {
      animation-play-state: paused;
    }

    @media (prefers-reduced-motion: reduce) {
      .country-marquee-track {
        animation: none;
      }
    }
  `}</style>

      </section>

      {/* =====================================================
    CONTINUE EXPLORING — PAGE NAVIGATION
===================================================== */}

      <section className="bg-[#F5EEE7] text-[#260506]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 md:py-24 lg:px-16">

          <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-5 block text-xs font-semibold uppercase tracking-[0.22em] text-[#A06A52]">
                Continue Exploring
              </span>

              <h2 className="font-serif text-[clamp(2.5rem,4.5vw,4.5rem)] leading-none tracking-[-0.04em]">
                Discover the wider picture.
              </h2>
            </div>

            <span className="text-xs uppercase tracking-[0.18em] text-[#260506]/50">
              Explore KHĀNATE
            </span>
          </div>

          <div className="border-t border-[#260506]/20">

            {[
              {
                number: "01",
                title: "Our Focus",
                description: "The thinking behind opportunity.",
                to: "/focus",
              },
              {
                number: "02",
                title: "Opportunities",
                description: "Explore areas of potential across Europe.",
                to: "/opportunities",
              },
              {
                number: "03",
                title: "BridgeEurope™",
                description: "Discover the cross-border platform.",
                to: "/bridge-europe",
              },
              {
                number: "04",
                title: "Insights",
                description: "Perspectives on markets and strategy.",
                to: "/insights",
              },
            ].map((item) => (
              <Link
                key={item.number}
                to={item.to}
                className="group grid grid-cols-[42px_1fr_30px] items-center gap-4 border-b border-[#260506]/20 py-7 transition-colors duration-300 hover:bg-[#E9DED4] sm:grid-cols-[60px_1fr_1fr_35px] sm:gap-6 sm:px-4"
              >
                <span className="font-mono text-xs text-[#A06A52]">
                  {item.number}
                </span>

                <h3 className="font-serif text-2xl tracking-[-0.02em] sm:text-3xl">
                  {item.title}
                </h3>

                <p className="hidden text-base text-[#260506]/55 sm:block">
                  {item.description}
                </p>

                <span className="justify-self-end text-xl text-[#92764F] transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>
            ))}

          </div>

          {/* Private Access */}
          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-xl sm:text-2xl">
              Looking to explore an opportunity?
            </p>

            <Link
              to="/private-access"
              className="group inline-flex w-fit items-center gap-5 bg-[#260506] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F5EEE7] transition-colors hover:bg-[#5A101C]"
            >
              Private Access
              <span className="text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

        </div>
      </section>

    </>
  );
}

export default AboutPreview;
