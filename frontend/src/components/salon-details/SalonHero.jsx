function SalonHero({ salon, onBookClick, onViewServicesClick }) {
  return (
    <section className="relative bg-[#F5EFE6]">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        {/* Left Hero Copy */}
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:py-24 lg:pr-14">
          {salon.badge && (
            <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-white px-3.5 py-1 text-xs font-medium text-[#6E685F]">
              <span className="text-[#D4AF37]">★</span>
              {salon.badge} · {salon.rating} ({salon.reviews} reviews)
            </span>
          )}

          <h1 className="font-serif text-4xl font-normal uppercase leading-tight tracking-wide text-[#2A2825] sm:text-5xl lg:text-[54px]">
            Reveal Your
            <br />
            Natural Beauty
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-[#6E685F]">
            Welcome to {salon.name} — a full-service salon in {salon.location}{" "}
            dedicated to personalized hair, skincare, and grooming experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="rounded-lg bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C09B2A]"
            >
              Book an Appointment
            </button>
            <button
              type="button"
              onClick={onViewServicesClick}
              className="rounded-lg border border-[#DCD4C0] bg-white px-7 py-3 text-sm font-medium text-[#2A2825] transition hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              View Services
            </button>
          </div>
        </div>

        {/* Right Hero Image */}
        <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-[500px]">
          <img
            src={salon.image}
            alt={`${salon.name} interior`}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Floating Quick Info Bar */}
      <div className="relative z-10 mx-auto -mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-xl border border-[#E5DEC9] bg-white p-5 shadow-md shadow-black/5">
            <span className="mt-0.5 text-[#D4AF37]">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A2825]">
                Our Location
              </p>
              <p className="mt-1 text-sm text-[#6E685F]">
                {salon.location}
                {salon.distance ? ` · ${salon.distance}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-xl border border-[#E5DEC9] bg-white p-5 shadow-md shadow-black/5">
            <span className="mt-0.5 text-[#D4AF37]">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A2825]">
                Opening Hours
              </p>
              <p className="mt-1 text-sm text-[#6E685F]">
                {salon.hours || "Mon – Sat: 9:00 AM – 7:00 PM | Sun: Closed"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-xl border border-[#E5DEC9] bg-white p-5 shadow-md shadow-black/5">
            <span className="mt-0.5 text-[#D4AF37]">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A2825]">
                Get in Touch
              </p>
              <p className="mt-1 text-sm text-[#6E685F]">
                {salon.phone || "+91 98765 43210"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SalonHero;