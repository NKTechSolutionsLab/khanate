
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import img from "../images/principal.webp";

gsap.registerPlugin(ScrollTrigger);

function Principal() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const imageInnerRef = useRef(null);
  const contentRef = useRef(null);
  const nameRef = useRef(null);
  const statementRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const imageInner = imageInnerRef.current;
    const content = contentRef.current;
    const name = nameRef.current;
    const statement = statementRef.current;

    if (
      !section ||
      !image ||
      !imageInner ||
      !content ||
      !name ||
      !statement
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      // INITIAL ANIMATION STATES

      gsap.set([image, name, content, statement], {
        opacity: 0,
      });

      gsap.set(image, { y: 24 });
      gsap.set(name, { y: 20 });
      gsap.set(content, { y: 20 });
      gsap.set(statement, { y: 16 });

      // ENTRANCE ANIMATION

      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      intro
        .to(image, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
        })
        .to(
          name,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .to(
          content,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .to(
          statement,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
          },
          "-=0.25"
        );

      // SUBTLE IMAGE PARALLAX

      gsap.to(imageInner, {
        yPercent: -1,
        ease: "none",
        scrollTrigger: {
          trigger: image,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="principal"
      className="relative overflow-hidden bg-[#F5EEE7] text-[#191113]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-[84px] xl:px-16">

        {/* =========================================================
            01 — SECTION HEADER
        ========================================================== */}

        <div className="mb-10 flex items-center justify-between sm:mb-12">

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#A06A52]">
              06
            </span>

            <span className="h-px w-10 bg-[#B79A69]" />

            <span className="text-[13px] font-semibold uppercase tracking-[0.24em] text-[#191113] sm:text-[15px]">
              THE PRINCIPAL
            </span>
          </div>

          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#191113]/40 sm:block">
            FOUNDER · KHĀNATE
          </span>

        </div>


        {/* =========================================================
            02 — CENTRED PRINCIPAL IDENTITY

            NAME ALWAYS STAYS ON ONE LINE
        ========================================================== */}

        <div
          ref={nameRef}
          className="
            relative
            mx-auto
            mb-12
            flex
            min-h-[210px]
            max-w-[1100px]
            flex-col
            items-center
            justify-center
            px-2
            text-center

            sm:mb-14
            sm:min-h-[260px]

            lg:mb-16
            lg:min-h-[290px]
          "
        >

          {/* INTRODUCTION */}

          <div className="mb-6 flex items-center justify-center gap-4">

            <span className="h-px w-8 bg-[#B79A69]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A06A52] sm:text-[11px]">
              THE PERSON BEHIND THE PLATFORM
            </span>

            <span className="h-px w-8 bg-[#B79A69]" />

          </div>


          {/* SINGLE LINE NAME */}

          <h2
            className="
              flex
              flex-row
              flex-nowrap
              items-baseline
              justify-center
              whitespace-nowrap
              font-serif
              text-[clamp(2.25rem,8vw,6.5rem)]
              leading-none
              tracking-[-0.065em]
            "
          >

            <span className="text-[#260506] mr-5">
              Shehzad
            </span>

            <span className="text-[#A06A52]">
              Khan
            </span>

          </h2>


          {/* DESIGNATION */}

          <div className="mt-7 flex items-center justify-center gap-3 sm:gap-4">

            <span className="h-px w-7 bg-[#B79A69] sm:w-10" />

            <span className="text-[8px] font-semibold uppercase tracking-[0.13em] text-[#191113]/55 sm:text-[10px] sm:tracking-[0.2em]">
              MANAGING PARTNER · E-KHĀNATE WORLDWIDE
            </span>

            <span className="h-px w-7 bg-[#B79A69] sm:w-10" />

          </div>

        </div>


        {/* =========================================================
            03 — TWO CONNECTED SECTIONS

            NO GAP BETWEEN PORTRAIT AND INFORMATION PANEL
        ========================================================== */}

        <div
          className="
            grid
            grid-cols-1
            items-stretch
            gap-0

            lg:grid-cols-[0.88fr_1.12fr]
          "
        >

          {/* =======================================================
              LEFT — PORTRAIT
          ======================================================== */}

          <div
            ref={imageRef}
            className="
              group
              relative
              isolate
              aspect-[4/5]
              w-full
              overflow-visible
              bg-[#DED0C7]

              lg:aspect-auto
              lg:min-h-[760px]
            "
          >

            {/* MAROON OFFSET ACCENT */}

            <div
              className="
                pointer-events-none
                absolute
                -bottom-5
                -left-4
                -z-10
                h-[35%]
                w-[72%]
                bg-[#260506]

                sm:-left-5

                lg:-bottom-6
                lg:-left-6
              "
            />


            {/* IMAGE FRAME */}

            <div className="absolute inset-0 overflow-hidden bg-[#DED0C7]">

              <img
                ref={imageInnerRef}
                src={img}
                alt="Shehzad Khan, Founder and Managing Partner of E-Khānate WorldWide"
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                  object-[50%_16%]
                  transition-transform
                  duration-[1200ms]
                  ease-out
                  group-hover:scale-[1.015]
                "
              />


              {/* IMAGE WASH */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#130207]/80 via-transparent to-transparent" />


              {/* PORTRAIT IDENTITY */}

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">

                <div className="flex items-end justify-between gap-4">

                  <div>

                    <span className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#D8BF8E] sm:text-[11px] sm:tracking-[0.22em]">
                      FOUNDER & MANAGING PARTNER
                    </span>

                    <div className="mt-3 h-px w-10 bg-[#B79A69]" />

                  </div>

                  <span className="font-mono text-[9px] tracking-[0.16em] text-[#F5EEE7]/60">
                    KHĀNATE
                  </span>

                </div>

              </div>

            </div>


            {/* IMAGE CAPTION */}

            <div className="absolute -bottom-10 left-0 right-0 flex items-center justify-between border-b border-[#191113]/15 pb-3 pt-5">

              <span className="text-[9px] font-semibold uppercase tracking-[0.19em] text-[#191113]/45">
                LATVIA · EUROPE · GLOBAL
              </span>

              <span className="font-mono text-[9px] tracking-[0.16em] text-[#A06A52]">
                01 / 01
              </span>

            </div>

          </div>


          {/* =======================================================
              RIGHT — INFORMATION PANEL

              TOUCHES THE PORTRAIT WITH ZERO GAP
          ======================================================== */}

          <div
            ref={contentRef}
            className="
              relative
              min-w-0
              self-stretch
              bg-[#260506]
              px-6
              py-8
              text-[#F1E7DC]

              sm:px-9
              sm:py-10

              lg:px-9
              lg:py-11

              xl:px-12
              xl:py-12
            "
          >

            {/* PANEL HEADER */}

            <div className="flex items-center gap-4">

              <span className="h-px w-9 shrink-0 bg-[#B79A69]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B79A69] sm:text-[11px]">
                INTERNATIONAL BUSINESS · STRATEGIC ACCESS
              </span>

            </div>


            {/* MAIN STATEMENT */}

            <h3
              className="
                mt-7
                max-w-[700px]
                font-serif
                text-[2.45rem]
                leading-[0.98]
                tracking-[-0.045em]

                sm:text-[3.2rem]

                lg:text-[3rem]
                xl:text-[3.65rem]
              "
            >

              Building bridges
              <br />

              between Latvia,

              <span className="text-[#B79A69]">
                {" "}
                Europe and the world.
              </span>

            </h3>


            {/* BIOGRAPHY */}

            <div className="mt-8 border-t border-[#E8DDD3]/15 pt-7">

              <p className="max-w-[720px] text-[15px] leading-[1.85] text-[#D4C3BA]/80 sm:text-[16px] lg:text-[16px] xl:text-[17px]">
                Shehzad Khan is an international business strategist and
                ecosystem builder with more than 25 years of global business
                experience. His work focuses on positioning Latvia as a
                gateway to the European Union for entrepreneurs, innovative
                companies and investors.
              </p>

              <p className="mt-5 max-w-[720px] text-[15px] leading-[1.85] text-[#D4C3BA]/80 sm:text-[16px] lg:text-[16px] xl:text-[17px]">
                He is Managing Partner of SIA E-Khānate WorldWide and Founder
                of Bridge2Europe™. He is a Former Ambassador of MISSION
                Latvia and currently mentors through LIAA’s Business Growth
                Program. He is also Strategic Advisor at SIA AiFlo
                Technologies.
              </p>

              <p className="mt-5 max-w-[720px] text-[15px] leading-[1.85] text-[#D4C3BA]/80 sm:text-[16px] lg:text-[16px] xl:text-[17px]">
                He holds an Executive MBA in Strategic Management and Market
                Research, with professional experience across Dubai, Oman,
                Saudi Arabia and Kuwait. He has been based in Latvia since
                2018.
              </p>

            </div>


            {/* =====================================================
                PRINCIPAL'S APPROACH
            ====================================================== */}

            <div className="mt-9 border-t border-[#E8DDD3]/15 pt-7">

              <div className="flex items-center gap-4">

                <span className="h-px w-8 bg-[#B79A69]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B79A69]">
                  PRINCIPAL'S APPROACH
                </span>

              </div>


              {/* APPROACH ITEMS */}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-4 lg:gap-3">

                {/* 01 */}

                <div className="border-l border-[#B79A69]/35 pl-4">

                  <span className="font-mono text-[10px] tracking-[0.15em] text-[#B79A69]/65">
                    01
                  </span>

                  <p className="mt-3 font-serif text-[1.3rem] leading-[1.08] text-[#F1E7DC] sm:text-[1.35rem]">
                    Selective relationships.
                  </p>

                </div>


                {/* 02 */}

                <div className="border-l border-[#B79A69]/35 pl-4">

                  <span className="font-mono text-[10px] tracking-[0.15em] text-[#B79A69]/65">
                    02
                  </span>

                  <p className="mt-3 font-serif text-[1.3rem] leading-[1.08] text-[#F1E7DC]/85 sm:text-[1.35rem]">
                    Informed decisions.
                  </p>

                </div>


                {/* 03 */}

                <div className="border-l border-[#B79A69]/35 pl-4">

                  <span className="font-mono text-[10px] tracking-[0.15em] text-[#B79A69]/65">
                    03
                  </span>

                  <p className="mt-3 font-serif text-[1.3rem] leading-[1.08] text-[#D8BF8E] sm:text-[1.35rem]">
                    Long-term alignment.
                  </p>

                </div>

              </div>

            </div>


            {/* BOTTOM IDENTITY STRIP */}

            <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[#E8DDD3]/15 pt-6 sm:gap-x-6">

              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F1E7DC]/60">
                ADVISORY
              </span>

              <span className="h-3 w-px bg-[#F1E7DC]/20" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F1E7DC]/60">
                EU MARKET ENTRY
              </span>

              <span className="h-3 w-px bg-[#F1E7DC]/20" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F1E7DC]/60">
                PARTNERSHIPS
              </span>

            </div>

          </div>

        </div>


        {/* =========================================================
            04 — TRUST STATEMENT
        ========================================================== */}

        <div
          ref={statementRef}
          className="
            relative
            mt-16
            border-t
            border-[#191113]/15
            pt-8

            sm:mt-20

            lg:mt-24
            lg:pt-10
          "
        >

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <p
              className="
                max-w-[850px]
                font-serif
                text-[1.85rem]
                leading-[1.04]
                tracking-[-0.035em]

                sm:text-[2.35rem]
                lg:text-[2.8rem]
              "
            >

              Meaningful opportunities are built through

              <span className="text-[#A06A52]">
                {" "}
                trusted relationships.
              </span>

            </p>

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#191113]/40">
              THE KHĀNATE PRINCIPLE
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Principal;
