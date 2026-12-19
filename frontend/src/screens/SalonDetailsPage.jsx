import { useEffect, useRef } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { salons } from "../data/salons";
import SalonHero from "../components/salon-details/SalonHero";
import ServicesCarousel from "../components/salon-details/ServicesCrousel";
import SalonAboutBooking from "../components/salon-details/SalonAboutBooking";
import SalonGallery from "../components/salon-details/SalonGallery";
import SalonReviews from "../components/salon-details/SalonReviews";

const demoGallery = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900",
  "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d5?w=900",
];

const demoReviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    comment:
      "Great experience! Staff was professional and the service was excellent.",
  },
  {
    id: 2,
    name: "Aman Verma",
    rating: 4,
    comment: "Nice ambience and friendly staff. Overall a good experience.",
  },
  {
    id: 3,
    name: "Priya Singh",
    rating: 5,
    comment:
      "Very clean salon with excellent service. Would definitely visit again.",
  },
];

function SalonDetailsPage() {
  const { salonId } = useParams();
  const [searchParams] = useSearchParams();
  const bookingRef = useRef(null);
  const servicesRef = useRef(null);

  const salon = salons.find((item) => item.id === Number(salonId));

  useEffect(() => {
    if (searchParams.get("section") === "booking" && salon) {
      bookingRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [searchParams, salon]);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (!salon) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF6F0] px-4 text-center">
        <span className="text-5xl text-[#C5A059]">✂</span>
        <h1 className="mt-5 font-serif text-3xl font-medium text-[#2A2825]">
          Salon Not Found
        </h1>
        <p className="mt-2 text-[#6E685F]">
          The salon you are looking for may not exist.
        </p>
        <Link
          to="/"
          className="mt-6 rounded-lg bg-[#C5A059] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B08D46]"
        >
          Back to Salons
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#2A2825]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#E5DEC9] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A059]/60 text-[#C5A059]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M12 3c4 4 6 8 6 12a6 6 0 1 1-12 0c0-4 2-8 6-12Z" />
              </svg>
            </span>
            <div className="leading-tight">
              <span className="block font-serif text-xl font-medium tracking-wide text-[#2A2825]">
                {salon.name}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8A8379]">
                Salon & Spa
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#6E685F] md:flex">
            <Link to="/" className="transition hover:text-[#C5A059]">
              Explore
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection(servicesRef)}
              className="transition hover:text-[#C5A059]"
            >
              Services
            </button>
            <a href="#about" className="transition hover:text-[#C5A059]">
              About Us
            </a>
            <a href="#gallery" className="transition hover:text-[#C5A059]">
              Gallery
            </a>
            <a href="#reviews" className="transition hover:text-[#C5A059]">
              Reviews
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection(bookingRef)}
              className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#C09B2A] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Book Appointment
            </button>
            <span className="hidden items-center gap-1.5 text-sm font-medium text-[#4A4640] lg:flex">
              {salon.phone || "+91 98765 43210"}
            </span>
          </div>
        </div>
      </header>

      {/* 1. Hero + Quick Info */}
      <SalonHero
        salon={salon}
        onBookClick={() => scrollToSection(bookingRef)}
        onViewServicesClick={() => scrollToSection(servicesRef)}
      />

      {/* Main Content Wrapper (max-w-7xl so 7 cards fit nicely) */}
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8">
        {/* 2. Services Carousel */}
        <ServicesCarousel
          services={salon.services}
          startingPrice={salon.startingPrice}
          sectionRef={servicesRef}
        />

        {/* 3. About & Booking */}
        <SalonAboutBooking
          salon={salon}
          onBookClick={() => scrollToSection(bookingRef)}
        />

        {/* 4. Gallery */}
        <SalonGallery salonName={salon.name} images={demoGallery} />

        {/* 5. Reviews & Ratings */}
        <SalonReviews
          rating={salon.rating}
          totalReviews={salon.reviews}
          reviews={demoReviews}
        />
      </div>

      {/* Footer */}
      <footer className="border-t border-[#E5DEC9] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-[#8A8379] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            © {new Date().getFullYear()} {salon.name} · SalonHub
          </span>
          <Link
            to="/"
            className="font-semibold text-[#2A2825] hover:text-[#C5A059]"
          >
            Explore more salons →
          </Link>
        </div>
      </footer>
    </main>
  );
}

export default SalonDetailsPage;