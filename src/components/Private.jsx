
import { useEffect, useRef } from "react";
import { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_EMAIL = "REPLACE_WITH_CLIENT_EMAIL";

const groups = [
  {
    number: "01",
    title: "For",
    items: "Investors · Family Offices · Entrepreneurs · Businesses · Partners",
  },
  {
    number: "02",
    title: "Interests",
    items: "Investment · Real Estate · Business · Partnerships · Technology",
  },
  {
    number: "03",
    title: "Geography",
    items: "Europe · Latvia · India · Middle East · Central Asia",
  },
];

const steps = [
  {
    number: "01",
    title: "Introduce",
    text: "Share your background, interests and objectives.",
  },
  {
    number: "02",
    title: "Review",
    text: "KHĀNATE considers the relevance of your enquiry.",
  },
  {
    number: "03",
    title: "Connect",
    text: "Discuss potential next steps where there is alignment.",
  },
];

function Private() {
  const pageRef = useRef(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".private-reveal").forEach((element) => {
        gsap.from(element, {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (CONTACT_EMAIL === "REPLACE_WITH_CLIENT_EMAIL") {
      setMessage("Please configure the enquiry email before publishing.");
      return;
    }

    const data = new FormData(event.currentTarget);

    const subject = `Private Access Enquiry — ${data.get("name")}`;

    const body = `
Name: ${data.get("name")}
Email: ${data.get("email")}
Organisation: ${data.get("organisation") || "Not provided"}
Area of Interest: ${data.get("interest")}
Geography: ${data.get("geography")}

Message:
${data.get("message")}
`;

    const url =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = url;

    setMessage("Your email application is opening with your enquiry.");
  };

  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#130207] text-[#F5EEE7]"
    >
      {/* 01 — INTRODUCTION */}
      <section className="relative">
        <div className="pointer-events-none absolute right-[-10%] top-[10%] h-[550px] w-[550px] rounded-full bg-[#260506]/60 blur-[150px]" />

        <div className="relative mx-auto max-w-[1440px] px-6 pb-24 pt-36 sm:px-10 md:pb-28 md:pt-44 lg:px-16">

          <div className="mb-20 flex items-center justify-between border-b border-[#F5EEE7]/15 pb-5">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-[#B79A69]">07</span>
              <span className="h-px w-8 bg-[#B79A69]" />
              <span className="text-xs font-medium uppercase tracking-[0.22em]">
                Private Access
              </span>
            </div>

            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#F5EEE7]/40 sm:block">
              By Invitation · By Qualification
            </span>
          </div>

          <div className="private-reveal grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">

            <div>
              <span className="mb-7 block text-xs uppercase tracking-[0.22em] text-[#B79A69]">
                The Next Conversation
              </span>

              <h1 className="max-w-[850px] font-serif text-[clamp(3.3rem,6.2vw,6.5rem)] leading-[0.98] tracking-[-0.045em]">
                Explore what becomes possible through{" "}
                <span className="text-[#B79A69]">alignment.</span>
              </h1>
            </div>

            <div className="max-w-[460px] lg:pb-2">
              <p className="text-lg leading-[1.85] text-[#F5EEE7]/75">
                A private point of contact for investors, businesses
                and strategic partners exploring opportunities
                connected to Europe.
              </p>

              <a
                href="#enquiry"
                className="group mt-8 inline-flex items-center gap-5 border-b border-[#B79A69]/60 pb-3 text-xs uppercase tracking-[0.2em] hover:text-[#B79A69]"
              >
                Introduce Your Interest
                <span className="text-xl transition-transform group-hover:translate-x-2">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — RELEVANCE */}
      <section className="private-section bg-[#F5EEE7] text-[#260506]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 md:py-24 lg:px-16">

          <div className="private-reveal mb-14 max-w-[750px]">
            <span className="mb-5 block text-xs uppercase tracking-[0.22em] text-[#A06A52]">
              Who We Engage With
            </span>

            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.04] tracking-[-0.04em]">
              Relevant interests. Shared direction.
            </h2>
          </div>

          <div className="grid grid-cols-1 border-t border-[#260506]/20 md:grid-cols-3">
            {groups.map((group, index) => (
              <div
                key={group.number}
                className={`private-reveal py-8 ${
                  index > 0
                    ? "border-t border-[#260506]/20 md:border-l md:border-t-0 md:px-8"
                    : "md:pr-8"
                }`}
              >
                <span className="font-mono text-xs text-[#A06A52]">
                  {group.number}
                </span>

                <h3 className="mt-5 font-serif text-3xl">
                  {group.title}
                </h3>

                <p className="mt-4 text-base leading-[1.9] text-[#260506]/65 md:text-lg">
                  {group.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — WHAT HAPPENS NEXT */}
      <section className="private-section">
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">

          <div className="private-reveal mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-5 block text-xs uppercase tracking-[0.22em] text-[#B79A69]">
                The Process
              </span>

              <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.04] tracking-[-0.04em]">
                From enquiry to conversation.
              </h2>
            </div>

            <span className="text-xs uppercase tracking-[0.16em] text-[#F5EEE7]/40">
              Three simple steps
            </span>
          </div>

          <div className="grid grid-cols-1 border-t border-[#F5EEE7]/20 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`private-reveal py-8 md:py-10 ${
                  index > 0
                    ? "border-t border-[#F5EEE7]/15 md:border-l md:border-t-0 md:border-[#F5EEE7]/20 md:px-8"
                    : "md:pr-8"
                }`}
              >
                <span className="font-mono text-sm text-[#B79A69]">
                  {step.number}
                </span>

                <h3 className="mt-7 font-serif text-3xl md:text-4xl">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-[330px] text-base leading-[1.85] text-[#F5EEE7]/60 md:text-lg">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — ENQUIRY */}
      <section
        id="enquiry"
        className="private-section bg-[#260506]"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">

          <div className="private-reveal mb-14 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-20">

            <div>
              <span className="mb-5 block text-xs uppercase tracking-[0.22em] text-[#B79A69]">
                Private Enquiry
              </span>

              <h2 className="max-w-[760px] font-serif text-[clamp(3rem,5.5vw,5.5rem)] leading-[1.02] tracking-[-0.04em]">
                Tell us what you're exploring.
              </h2>
            </div>

            <p className="text-base leading-[1.85] text-[#F5EEE7]/65 md:text-lg">
              Share a little about your objectives and the
              opportunity or market that interests you.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#F5EEE7]/20 pt-9 md:grid-cols-2">

              <div>
                <label htmlFor="name" className="form-label">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="email" className="form-label">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Your business email"
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="organisation" className="form-label">
                  Organisation
                </label>
                <input
                  id="organisation"
                  name="organisation"
                  placeholder="Company or organisation"
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="interest" className="form-label">
                  Area of Interest *
                </label>
                <select
                  id="interest"
                  name="interest"
                  required
                  defaultValue=""
                  className="form-input"
                >
                  <option value="" disabled>Select an area</option>
                  {groups[1].items.split(" · ").map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="geography" className="form-label">
                  Geography *
                </label>
                <select
                  id="geography"
                  name="geography"
                  required
                  defaultValue=""
                  className="form-input"
                >
                  <option value="" disabled>Select a region</option>
                  {groups[2].items.split(" · ").map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                  <option value="Multiple regions">Multiple regions</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="form-label">
                  Your Enquiry *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={20}
                  rows={2}
                  placeholder="Briefly describe your objectives..."
                  className="form-input resize-y"
                />
              </div>

            </div>

            <div className="mt-10 flex flex-col gap-6 border-t border-[#F5EEE7]/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[440px] text-sm leading-[1.8] text-[#F5EEE7]/40">
                Initial enquiries are reviewed for relevance.
                Further engagement is not guaranteed.
              </p>

              <button
                type="submit"
                className="group inline-flex min-h-[60px] w-full items-center justify-between gap-8 border-y border-[#B79A69]/50 px-1 text-xs uppercase tracking-[0.2em] transition-colors hover:border-[#B79A69] hover:text-[#B79A69] sm:w-auto sm:min-w-[280px]"
              >
                Send Enquiry
                <span className="text-xl transition-transform group-hover:translate-x-2">
                  →
                </span>
              </button>
            </div>

            {message && (
              <p role="status" className="mt-5 text-sm text-[#D8BF8E]">
                {message}
              </p>
            )}
          </form>

          <div className="mt-20 flex flex-col gap-4 border-t border-[#F5EEE7]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-serif text-base tracking-[0.2em] text-[#B79A69]">
              KHĀNATE
            </span>

            <span className="text-[10px] uppercase tracking-[0.18em] text-[#F5EEE7]/40">
              Private · Selective · Europe
            </span>
          </div>
        </div>
      </section>

      <style>{`
        .form-label {
          display: block;
          margin-bottom: 12px;
          color: #B79A69;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .form-input {
          width: 100%;
          border: 0;
          border-bottom: 1px solid rgba(245, 238, 231, 0.25);
          border-radius: 0;
          background: transparent;
          padding: 14px 0;
          color: #F5EEE7;
          font-size: 16px;
          outline: none;
          transition: border-color 300ms ease;
        }

        .form-input:focus {
          border-color: #B79A69;
        }

        .form-input::placeholder {
          color: rgba(245, 238, 231, 0.3);
        }

        .form-input option {
          background: #130207;
          color: #F5EEE7;
        }
      `}</style>
    </main>
  );
}

export default Private;
