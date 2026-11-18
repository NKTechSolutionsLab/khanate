
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import logo from "../images/logo.png";
import { Link, NavLink, useLocation } from "react-router-dom";

const navItems = [
  { label: "ABOUT", link: "/about" },
  { label: "FOCUS", link: "/focus" },
  { label: "OPPORTUNITIES", link: "/opportunities" },
  { label: "BRIDGEEUROPE™", link: "/bridge-europe" },
  { label: "INSIGHTS", link: "/insights" },
];

function Nav({ animate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Prevent background page scrolling while mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useLayoutEffect(() => {
    if (!animate) return;

    const nav = navRef.current;
    if (!nav) return;

    const logoElement = nav.querySelector(".nav-logo");
    const links = nav.querySelectorAll(".nav-link");
    const accessButton = nav.querySelector(".nav-access");
    const mobileButton = nav.querySelector(".nav-mobile-button");

    const timeline = gsap.timeline();

    if (logoElement) {
      timeline.to(logoElement, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
      });
    }

    if (links.length) {
      timeline.to(
        links,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
        },
        "-=0.55"
      );
    }

    const finalTargets = [accessButton, mobileButton].filter(Boolean);

    if (finalTargets.length) {
      timeline.to(
        finalTargets,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.5"
      );
    }

    return () => {
      timeline.kill();
    };
  }, [animate]);

  return (
    <header
      ref={navRef}
      className={`
        ${isHome ? "absolute" : "sticky"}
        inset-x-0 top-0 z-50 w-full
        transition-colors duration-300
        ${
          menuOpen
            ? "border-b border-[#B79A69]/20 bg-[#130207] shadow-none backdrop-blur-none"
            : isHome
              ? "border-transparent bg-transparent shadow-none backdrop-blur-none"
              : "border-b border-[#260506]/10 bg-[#F0E7DE]/95 shadow-[0_5px_25px_rgba(38,5,6,0.08)] backdrop-blur-xl"
        }
      `}
    >
      <nav
        className="
          mx-auto flex w-full max-w-360
          items-center justify-between
          px-6 py-3
          sm:px-8
          lg:px-10 lg:py-4
          xl:px-12
        "
      >
        {/* Logo / Wordmark */}
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="KHĀNATE home"
          className={`
            nav-logo relative z-60 flex
            h-[4.05rem] items-center
            translate-y-3.5 opacity-50
            transition-colors duration-300
            ${
              isHome
                ? "w-[13.35rem] overflow-hidden"
                : "w-auto overflow-visible"
            }
            ${
              menuOpen && !isHome
                ? "text-[#F5EEE7]"
                : isHome
                  ? ""
                  : "text-[#260506]"
            }
          `}
        >
          {isHome ? (
            <img
              src={logo}
              alt="KHĀNATE"
              className="h-[6.7rem] w-[11rem] max-w-none object-cover object-center"
            />
          ) : (
            <span className="flex flex-col justify-center">
              <span className="font-serif text-[2rem] font-medium leading-none tracking-[0.19em] sm:text-[2.2rem]">
                KHĀNATE
              </span>

              <span className="mt-2 text-[8px] font-medium uppercase tracking-[0.27em] text-[#A06A52]">
                Capital · Connections · Opportunity
              </span>
            </span>
          )}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center lg:flex">
          <div className="flex items-center gap-2 xl:gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.link}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `
                    nav-link group relative
                    translate-y-3.5 whitespace-nowrap
                    rounded-sm px-3 py-3
                    text-[13px] font-semibold
                    uppercase tracking-[0.15em]
                    opacity-0
                    transition-all duration-300
                    ${
                      isHome
                        ? isActive
                          ? "bg-[#F5EEE7]/10 text-[#D6B982]"
                          : "text-[#F5EEE7]/90 hover:bg-[#F5EEE7]/[0.06] hover:text-[#D6B982]"
                        : isActive
                          ? "bg-[#E4D5C8] text-[#7B3E32]"
                          : "text-[#260506] hover:bg-[#E9DED4] hover:text-[#8C5141]"
                    }
                  `
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}

                    <span
                      className={`
                        absolute bottom-1.5 left-3 right-3
                        h-px origin-left
                        transition-transform duration-300
                        ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }
                        ${isHome ? "bg-[#B79A69]" : "bg-[#A06A52]"}
                      `}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop Private Access */}
          <Link
            to="/private-access"
            onClick={closeMenu}
            className={`
              nav-access group ml-7 flex h-11 w-45
              translate-y-3.5 items-center justify-between
              border px-5
              text-[9.6px] font-semibold uppercase tracking-[0.16em]
              text-[#F5EEE7] opacity-0
              transition-all duration-300
              hover:border-[#B79A69]
              hover:bg-[#B79A69]
              hover:text-[#191113]
              xl:ml-8 xl:h-11.5 xl:w-47 xl:text-[10.8px]
              ${
                isHome
                  ? "border-[#B79A69]/70 bg-[#5A101C]/65"
                  : "border-[#5A101C] bg-[#5A101C]"
              }
            `}
          >
            <span>PRIVATE ACCESS</span>

            <span className="text-[19.2px] font-light leading-none transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={menuOpen}
          className="nav-mobile-button relative z-60 flex h-10 w-10 translate-y-3.5 flex-col items-center justify-center gap-1.25 border border-[#B79A69]/70 bg-[#130207]/80 opacity-0 lg:hidden"
        >
          <span
            className={`h-px w-4.25 bg-[#F5EEE7] transition-transform duration-300 ${
              menuOpen ? "translate-y-0.75 rotate-45" : ""
            }`}
          />

          <span
            className={`h-px w-4.25 bg-[#F5EEE7] transition-transform duration-300 ${
              menuOpen ? "-translate-y-0.75 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`
          fixed inset-0 z-40
          h-[100dvh] overflow-y-auto
          bg-[#130207]
          transition-all duration-500
          lg:hidden
          ${
            menuOpen
              ? "visible pointer-events-auto opacity-100"
              : "invisible pointer-events-none opacity-0"
          }
        `}
      >
        <div className="flex min-h-[100dvh] flex-col bg-[#130207] px-6 pb-6 pt-28 sm:px-10">

          <div className="mb-7 flex items-center gap-4">
            <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#B79A69]">
              Navigation
            </span>

            <span className="h-px w-10 bg-[#B79A69]/60" />
          </div>

          <div className="flex flex-col">
            {navItems.map((item, index) => (
              <NavLink
                key={item.label}
                to={item.link}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `
                    group grid min-h-15.5
                    grid-cols-[30px_1fr_22px]
                    items-center border-b
                    transition-colors duration-300
                    ${
                      isActive
                        ? "border-[#B79A69]/35 bg-[#B79A69]/10 text-[#D8BF8E]"
                        : "border-[#F5EEE7]/10 text-[#F5EEE7] hover:text-[#B79A69]"
                    }
                  `
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="text-[8.4px] tracking-[0.12em] text-[#B79A69]">
                      0{index + 1}
                    </span>

                    <span className="text-[14px] font-semibold uppercase tracking-[0.17em]">
                      {item.label}
                    </span>

                    <span className="text-[19.2px] font-light transition-transform duration-300 group-hover:translate-x-1">
                      {isActive ? "●" : "→"}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <Link
            to="/private-access"
            onClick={closeMenu}
            className="nav-access group mt-7 flex h-12 items-center justify-between border border-[#B79A69]/70 bg-[#5A101C] px-5 text-[9.6px] font-semibold uppercase tracking-[0.17em] text-[#F5EEE7] transition-all duration-300 hover:bg-[#B79A69] hover:text-[#191113]"
          >
            <span>PRIVATE ACCESS</span>

            <span className="text-[19.2px] font-light">
              →
            </span>
          </Link>

          <div className="mt-auto border-t border-[#B79A69]/25 pt-5">
            <div className="flex items-center justify-between text-[8.4px] uppercase tracking-[0.17em] text-[#817173]">
              <span>RIGA · LATVIA</span>
              <span>EUROPEAN UNION</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Nav;
