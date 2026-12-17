import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const SalonDetailsModal = ({ salon, onClose }) => {
  const navigate = useNavigate();
  const modalRef = useRef(null);

  useEffect(() => {
    if (!salon) return;

    const previouslyFocusedElement = document.activeElement;
    const modalElement = modalRef.current;

    if (!modalElement) return;

    modalElement.focus();

    const focusableSelector = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      '[tabindex]:not([tabindex="-1"])',
    ].join(",");

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        modalElement.querySelectorAll(focusableSelector);

      if (focusableElements.length === 0) {
        event.preventDefault();
        modalElement.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          document.activeElement === modalElement ||
          !modalElement.contains(document.activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement ||
          !modalElement.contains(document.activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedElement?.focus();
    };
  }, [salon, onClose]);

  if (!salon) return null;

  const handleViewFullDetails = () => {
    navigate(`/salons/${salon.id}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="salon-modal-title"
        tabIndex={-1}
        className="relative max-h-[92vh] w-full max-w-[540px] overflow-y-auto rounded-[24px] bg-[#FAF6F0] shadow-2xl outline-none"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Salon Image Header */}
        <div className="relative h-60 sm:h-64">
          <img
            src={salon.image}
            alt={`${salon.name} salon`}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close salon details"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl font-light text-[#2A2825] shadow-md transition hover:scale-105 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A2825]"
          >
            &times;
          </button>

          {/* Top Rated Badge */}
          {salon.badge && (
            <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-[#FAF6F0]/95 px-3.5 py-1.5 text-xs font-medium text-[#2A2825] shadow-sm backdrop-blur-xs">
              <svg
                className="h-3.5 w-3.5 text-[#C5A059]"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {salon.badge}
            </span>
          )}
        </div>

        {/* Salon Information Body */}
        <div className="px-6 py-7 text-center sm:px-8">
          {/* Name & Location/Meta */}
          <div>
            <h2
              id="salon-modal-title"
              className="font-serif text-3xl font-medium tracking-wide text-[#2A2825] sm:text-4xl"
            >
              {salon.name}
            </h2>

            <p className="mt-2.5 text-sm text-[#6E685F]">
              {salon.location}
              {salon.phone ? ` • ${salon.phone}` : ""}
            </p>
          </div>

          {/* Rating and Price Cards */}
          <div className="mt-6 grid grid-cols-2 gap-3.5">
            {/* Customer Rating Card */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EEE4]/70 px-4 py-4">
              <p className="text-xs font-medium text-[#6E685F]">
                Customer Rating
              </p>

              <p className="mt-1.5 flex items-center justify-center gap-1.5 text-2xl font-bold text-[#2A2825]">
                <svg
                  className="h-5 w-5 text-[#E5B842]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {salon.rating}
              </p>

              <p className="mt-1 text-xs text-[#6E685F]">
                {salon.reviews} reviews
              </p>
            </div>

            {/* Starting Price Card */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EEE4]/70 px-4 py-4">
              <p className="text-xs font-medium text-[#6E685F]">
                Starting Price
              </p>

              <p className="mt-1.5 text-2xl font-bold text-[#2A2825]">
                ₹{salon.startingPrice}+
              </p>

              <p className="mt-1 text-xs text-[#6E685F]">
                Services pricing
              </p>
            </div>
          </div>

          {/* Popular Services */}
          <div className="mt-7">
            <h3 className="text-base font-bold text-[#2A2825]">
              Popular Services
            </h3>

            <div className="mt-3.5 flex flex-wrap justify-center gap-2">
              {salon.services.map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-[#DCD4C0] bg-transparent px-4 py-1.5 text-xs font-medium text-[#4A4640] sm:text-sm"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Action Button & Footer */}
          <div className="mt-7">
            <button
              type="button"
              onClick={handleViewFullDetails}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#262421] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#3A3733] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#262421] sm:text-base"
            >
              View Full Details
              <span aria-hidden="true">→</span>
            </button>

            <p className="mt-3.5 text-xs text-[#6E685F]">
              Need help? Call {salon.phone || "(555) 123-4567"} •{" "}
              {salon.hours || "Mon–Sat: 9:00 AM – 7:00 PM"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalonDetailsModal;