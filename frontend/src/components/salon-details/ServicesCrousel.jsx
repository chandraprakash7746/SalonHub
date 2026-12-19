import { useEffect, useRef, useState } from "react";

const getServiceIcon = (serviceName = "") => {
  const name = serviceName.toLowerCase();

  if (
    name.includes("hair") ||
    name.includes("cut") ||
    name.includes("style") ||
    name.includes("beard") ||
    name.includes("shave")
  ) {
    return (
      <svg
        className="h-9 w-9 text-[#C5A059]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    );
  }

  if (
    name.includes("color") ||
    name.includes("colour") ||
    name.includes("balayage") ||
    name.includes("highlight") ||
    name.includes("keratin") ||
    name.includes("makeup")
  ) {
    return (
      <svg
        className="h-9 w-9 text-[#C5A059]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
        <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" />
      </svg>
    );
  }

  if (
    name.includes("nail") ||
    name.includes("manicure") ||
    name.includes("pedicure")
  ) {
    return (
      <svg
        className="h-9 w-9 text-[#C5A059]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22c4 0 6-3 6-7V9a6 6 0 0 0-12 0v6c0 4 2 7 6 7Z" />
        <path d="M9 9a3 3 0 0 1 6 0v3H9V9Z" />
      </svg>
    );
  }

  return (
    <svg
      className="h-9 w-9 text-[#C5A059]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M9 10h.01" />
      <path d="M15 10h.01" />
      <path d="M9.5 15a3.5 3.5 0 0 0 5 0" />
      <path d="M4.5 9.5C5.5 6.5 8.5 4.5 12 4.5s6.5 2 7.5 5" />
    </svg>
  );
};

function ServicesCarousel({ services = [], startingPrice, sectionRef }) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;

    const overflowing = el.scrollWidth > el.clientWidth + 2;
    setIsOverflowing(overflowing);
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [services]);

  const scrollServices = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section ref={sectionRef} id="services" className="text-center">
      {/* Header - Centered */}
      <div className="mb-8 flex flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
          What we offer
        </p>
        <h2 className="mt-1 font-serif text-3xl font-medium text-[#2A2825] sm:text-4xl">
          Our Essential Services
        </h2>
        <div className="mx-auto mt-3 h-px w-16 bg-[#D4AF37]/60" />

        {/* Left / Right Buttons (sirf tab dikhenge jab cards zyada hon) */}
        {isOverflowing && (
          <div className="mt-5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollServices("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll services left"
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#2A2825] shadow-sm transition ${
                canScrollLeft
                  ? "hover:border-[#C5A059] hover:text-[#C5A059] active:scale-95"
                  : "cursor-not-allowed opacity-40"
              }`}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollServices("right")}
              disabled={!canScrollRight}
              aria-label="Scroll services right"
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#2A2825] shadow-sm transition ${
                canScrollRight
                  ? "hover:border-[#C5A059] hover:text-[#C5A059] active:scale-95"
                  : "cursor-not-allowed opacity-40"
              }`}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Scrollable Track: Mobile 3 | Tablet 4 | Desktop 7 */}
      <div
        ref={scrollRef}
        onScroll={updateScrollButtons}
        className={`flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] md:gap-4 [&::-webkit-scrollbar]:hidden ${
          !isOverflowing ? "justify-center" : ""
        }`}
      >
        {services.map((service) => (
          <article
            key={service}
            className="flex w-[calc((100%-24px)/3)] shrink-0 snap-start flex-col items-center justify-center rounded-xl border border-[#E5DEC9] bg-white px-2 py-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#C5A059] hover:shadow-md md:w-[calc((100%-48px)/4)] md:px-4 md:py-7 lg:w-[calc((100%-96px)/7)] lg:px-3"
          >
            <div className="mb-3">{getServiceIcon(service)}</div>

            <h3 className="font-serif text-xs font-medium leading-snug text-[#2A2825] sm:text-sm md:text-base">
              {service}
            </h3>

            <p className="mt-1 text-[11px] text-[#6E685F] sm:text-xs">
              — From ₹{startingPrice}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ServicesCarousel;