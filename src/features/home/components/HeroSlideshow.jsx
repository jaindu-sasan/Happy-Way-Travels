import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Headphones,
  MapPinned,
  SlidersHorizontal,
} from "lucide-react";

const trustItems = [
  {
    icon: MapPinned,
    label: "Local Sri Lankan Experts",
  },
  {
    icon: SlidersHorizontal,
    label: "Flexible Private Tours",
  },
  {
    icon: Headphones,
    label: "24/7 Travel Support",
  },
];

export default function HeroSlideshow() {
  return (
    <section
      className="relative isolate h-[100svh] min-h-[700px]
        overflow-hidden bg-[#0f3f3f]"
    >
      {/* Mobile background image */}
      <img
        src="/assets/homepage/hero/hero-sigiriya-mobile.jpg"
        alt="Sigiriya Rock surrounded by the Sri Lankan landscape"
        fetchPriority="high"
        className="absolute inset-0 -z-30 h-full w-full
          object-cover object-[65%_center] md:hidden"
      />

      {/* Desktop background image */}
      <img
        src="/assets/homepage/hero/hero-ocean2.webp"
        alt="Sigiriya Rock surrounded by the Sri Lankan landscape"
        fetchPriority="high"
        className="absolute inset-0 -z-30 hidden h-full w-full
          object-cover object-[58%_center] md:block"
      />

      {/* Desktop overlay */}
      <div
        className="absolute inset-0 -z-20 hidden
          bg-[linear-gradient(90deg,rgba(3,50,52,0.72)_0%,rgba(5,61,63,0.55)_26%,rgba(8,63,64,0.24)_54%,rgba(8,63,64,0.02)_100%)]
          md:block"
      />

      {/* Desktop bottom overlay */}
      <div
        className="absolute inset-0 -z-20 hidden
          bg-gradient-to-t
          from-[#042f31]/6
          via-transparent
          to-black/0
          md:block"
      />

      {/* Mobile overlay */}
      <div
        className="absolute inset-0 -z-20
          bg-gradient-to-b
          from-[#082f2f]/20
          via-[#0f3f3f]/35
          to-[#082f2f]/65
          md:hidden"
      />

      {/* Hero content */}
      <div
        className="flex w-full items-start
          px-5 pb-16 pt-[125px]
          sm:px-8 sm:pt-[135px]
          md:px-12 md:pt-[150px]
          lg:px-[6.4vw] lg:pt-[160px]"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.75,
            ease: "easeOut",
          }}
          className="w-full max-w-[900px]"
        >
          {/* Small heading */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.15,
            }}
            className="mb-5 text-xs font-bold uppercase
              tracking-normal text-[#8bdce1]
              sm:text-sm
              md:mb-6
              lg:mb-6 lg:text-[15px]"
          >
            Private Sri Lanka Tours, Made for You
          </motion.p>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="max-w-[850px] font-normal
              !text-[50px] !leading-[0.98] !text-white
              sm:!text-[60px]
              md:!text-[70px]
              lg:!text-[78px]
              xl:!text-[84px]"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Discover Sri Lanka

            <span
              className="mt-2 block !text-white
                drop-shadow-[0_5px_20px_rgba(0,0,0,0.15)]"
            >
              Your Way
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
            className="mt-6 max-w-[640px]
              text-base leading-7 text-white/90
              sm:text-lg sm:leading-8
              md:mt-7 md:text-[20px]
              lg:text-[20px] lg:leading-[1.5]"
          >
            Custom private tours with trusted local drivers,

            <span className="block">
              handpicked stays and 24/7 support.
            </span>
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            className="mt-8 flex flex-col gap-4
              sm:mt-9 sm:flex-row sm:items-center
              lg:gap-5"
          >
            {/* Primary button */}
            <Link
              to="/free-sri-lanka-itinerary"
              className="group inline-flex min-h-[58px]
                items-center justify-between gap-5
                rounded-lg bg-[#008a69]
                px-5 py-3 text-base font-semibold text-white
                shadow-[0_12px_30px_rgba(5,150,105,0.28)]
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-[#009b78]
                hover:shadow-[0_16px_35px_rgba(5,150,105,0.38)]
                sm:min-w-[285px]
                lg:min-h-[62px]
                lg:min-w-[295px]
                lg:px-7
                lg:text-[17px]"
            >
              <span>Plan My Free Itinerary</span>

              <span
                className="flex h-9 w-9 shrink-0
                  items-center justify-center rounded-full
                  bg-white text-emerald-700
                  transition-transform duration-300
                  group-hover:translate-x-1"
              >
                <ArrowRight size={19} strokeWidth={2.2} />
              </span>
            </Link>

            {/* Secondary button */}
            <Link
              to="/sri-lanka-tour-packages"
              className="group inline-flex min-h-[58px]
                items-center justify-between gap-5
                rounded-lg border border-white/70
                bg-white/5 px-5 py-3
                text-base font-semibold text-white
                backdrop-blur-sm
                transition-all duration-300
                hover:-translate-y-0.5
                hover:border-white
                hover:bg-white/15
                sm:min-w-[265px]
                lg:min-h-[62px]
                lg:min-w-[280px]
                lg:px-7
                lg:text-[17px]"
            >
              <span>View Tour Packages</span>

              <span
                className="flex h-9 w-9 shrink-0
                  items-center justify-center rounded-full
                  border border-white/70 bg-white/5
                  transition-transform duration-300
                  group-hover:translate-x-1"
              >
                <ArrowRight size={19} strokeWidth={2.2} />
              </span>
            </Link>
          </motion.div>

          {/* Trust points — desktop/tablet only */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.45,
            }}
            className="mt-9 hidden max-w-[850px]
              grid-cols-3 gap-0
              border-t border-white/20 pt-6
              md:grid
              lg:mt-10"
          >
            {trustItems.map(({ icon: Icon, label }, index) => (
              <div
                key={label}
                className={`flex items-center gap-3 ${
                  index > 0
                    ? "border-l border-white/20 pl-5 lg:pl-6"
                    : ""
                } ${
                  index < trustItems.length - 1
                    ? "pr-5 lg:pr-6"
                    : ""
                }`}
              >
                <span
                  className="flex h-11 w-11 shrink-0
                    items-center justify-center rounded-full
                    border border-[#8bdce1]/55
                    bg-[#008a69]/40 text-white
                    shadow-[0_5px_18px_rgba(0,0,0,0.12)]
                    backdrop-blur-sm
                    lg:h-12 lg:w-12"
                >
                  <Icon size={20} strokeWidth={1.7} />
                </span>

                <span
                  className="text-sm font-medium leading-5
                    text-white/95
                    md:text-[15px]"
                >
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="pointer-events-none absolute
          inset-x-0 bottom-0 h-20
          bg-gradient-to-t
          from-[#062f31]/20
          to-transparent"
      />
    </section>
  );
}
