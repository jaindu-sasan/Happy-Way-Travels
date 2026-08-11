import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const navItems = [
  {
    to: "/",
    label: "Home",
    end: true,
  },
  {
    to: "/sri-lanka-tour-packages",
    label: "Tour Packages",
  },
  {
    to: "/free-sri-lanka-itinerary",
    label: "Free Itinerary",
  },
  {
    to: "/blog",
    label: "Blog",
  },
  {
    to: "/about",
    label: "About",
  },
  {
    to: "/contact",
    label: "Contact",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <nav
        className={`fixed left-0 z-50 w-full px-4
          transition-all duration-500 md:px-6
          ${
            scrolled
              ? "top-2"
              : "top-3 md:top-4 lg:top-6"
          }
        `}
      >
        {/* Navbar container */}
        <div
          className={`relative mx-auto flex w-full max-w-[1060px]
            items-center justify-between rounded-full
            px-4 transition-all duration-500
            md:px-6 lg:px-8
            ${
              scrolled
                ? "h-[58px] bg-white/95 shadow-[0_8px_28px_rgba(15,63,63,0.16)] backdrop-blur-xl md:h-[62px]"
                : "h-[60px] bg-white/90 shadow-[0_8px_25px_rgba(0,0,0,0.10)] backdrop-blur-md md:h-[66px] lg:h-[72px]"
            }
          `}
        >
        
         {/* Logo and company name */}
    <Link
        to="/"
        onClick={() => setIsOpen(false)}
        className="flex shrink-0 items-center gap-2.5"
      >
        <img
          src="/assets/logo.png"
          alt="Happy Way Travels"
          className={`shrink-0 rounded-full object-contain
            transition-all duration-300
            ${
              scrolled
                ? "h-11 w-11 md:h-12 md:w-12"
                : "h-11 w-11 md:h-12 md:w-12 lg:h-[58px] lg:w-[58px]"
            }
          `}
        />

        <span
          className="whitespace-nowrap font-serif text-[14px]
            font-bold text-[#0f3f3f]
            sm:text-base lg:text-[17px]"
        >
          Happy Way Travels
        </span>
    </Link>

          {/* Desktop navigation */}
          <ul
            className="hidden items-center gap-5
              font-medium lg:flex xl:gap-7"
          >
            {navItems.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `relative block whitespace-nowrap py-2
                    text-sm transition-colors duration-200
                    xl:text-[15px]
                    after:absolute after:bottom-0 after:left-0
                    after:h-[2px] after:rounded-full
                    after:bg-emerald-600
                    after:transition-all after:duration-300 ${
                      isActive
                        ? "font-semibold text-emerald-700 after:w-full"
                        : "text-slate-700 after:w-0 hover:text-emerald-700 hover:after:w-full"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-full
              bg-[#008a69] py-1 pl-4 pr-1
              font-semibold text-white
              shadow-[0_8px_18px_rgba(0,116,86,0.24)]
              transition-all duration-300
              hover:bg-[#00795d]
              hover:shadow-[0_10px_22px_rgba(0,116,86,0.30)]
              lg:flex"
          >
            <span className="whitespace-nowrap text-sm">
              Customize Trip
            </span>

            <span
              className="flex h-8 w-8 items-center
                justify-center rounded-full
                bg-white text-emerald-800"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-[17px] w-[17px]"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M5 12h14M14 7l5 5-5 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={
              isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isOpen}
            onClick={() => {
              setIsOpen((current) => !current);
            }}
            className="flex h-9 w-9 shrink-0
              flex-col items-center justify-center
              gap-[4px] rounded-full bg-emerald-700
              transition-colors hover:bg-emerald-800
              lg:hidden"
          >
            <span
              className={`block h-0.5 w-[18px]
                rounded-full bg-white
                transition-all duration-300 ${
                  isOpen
                    ? "translate-y-[6px] rotate-45"
                    : ""
                }`}
            />

            <span
              className={`block h-0.5 w-[18px]
                rounded-full bg-white
                transition-all duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
            />

            <span
              className={`block h-0.5 w-[18px]
                rounded-full bg-white
                transition-all duration-300 ${
                  isOpen
                    ? "-translate-y-[6px] -rotate-45"
                    : ""
                }`}
            />
          </button>

          {/* Mobile dropdown */}
          <div
            className={`absolute left-0 right-0
              top-[calc(100%+10px)]
              overflow-hidden rounded-2xl
              border border-emerald-100 bg-white
              shadow-[0_20px_50px_rgba(15,63,63,0.20)]
              transition-all duration-300 lg:hidden ${
                isOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-3 opacity-0"
              }
            `}
          >
            <ul className="p-3">
              {navItems.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-2.5
                      text-sm font-medium
                      transition-colors duration-200 ${
                        isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}

              <li className="mt-2 border-t border-slate-100 pt-3">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between
                    rounded-full bg-emerald-700
                    py-1.5 pl-5 pr-1.5
                    text-sm font-medium text-white
                    transition-colors hover:bg-emerald-800"
                >
                  <span>Customize Trip</span>

                  <span
                    className="flex h-8 w-8 items-center
                      justify-center rounded-full
                      bg-white text-emerald-800"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-[18px] w-[18px]"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M5 12h14M14 7l5 5-5 5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Transparent mobile click-outside area */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40
            bg-transparent
            lg:hidden"
        />
      )}
    </>
  );
}