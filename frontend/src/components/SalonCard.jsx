
import { useState } from "react";
import { Link } from "react-router-dom";

const SalonCard = ({ salon }) => {
  const [favorite, setFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#FAF6F0] text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Salon Image */}
      <div className="relative h-52 overflow-hidden">

        <Link
          to={`/salons/${salon.id}`}
          aria-label={`View ${salon.name} details`}
          className="block h-full w-full"
        >
          {imageError ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4EEE4] text-[#6E685F]">
              <span className="text-3xl" aria-hidden="true">✂️</span>
              <p className="mt-2 text-sm font-medium">
                Image unavailable
              </p>
            </div>
          ) : (
            <img
              src={salon.image}
              alt={`${salon.name} salon interior`}
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          )}
        </Link>

        {/* Salon Badge */}
        {salon.badge && (
          <span className="absolute left-3 top-3 rounded-full border border-[#E5DEC9] bg-[#FAF6F0]/95 px-3 py-1.5 text-xs font-medium text-[#2A2825] shadow-sm backdrop-blur-sm">
            {salon.badge}
          </span>
        )}

        {/* Favourite Button */}
        <button
          type="button"
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A2825] ${
            favorite
              ? "bg-white text-rose-500"
              : "bg-white/95 text-[#2A2825] hover:bg-white"
          }`}
          aria-pressed={favorite}
          aria-label={
            favorite
              ? "Remove from favourites"
              : "Add to favourites"
          }
          onClick={() =>
            setFavorite((previousFavorite) => !previousFavorite)
          }
        >
          <span className="text-xl" aria-hidden="true">
            {favorite ? "♥" : "♡"}
          </span>
        </button>
      </div>

      {/* Salon Information */}
      <div className="p-5">

        {/* Name and Rating */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-serif text-2xl font-medium tracking-wide text-[#2A2825]">
              {salon.name}
            </h3>

            <p className="mt-2 text-sm text-[#6E685F]">
              📍 {salon.location}
            </p>

            <p className="mt-1 text-xs text-[#8A8379]">
              {salon.distance} away
            </p>
          </div>

          {/* Rating */}
          <div className="flex shrink-0 items-center gap-1 rounded-xl border border-[#E5DEC9] bg-[#F4EEE4] px-2.5 py-1.5 text-sm font-semibold text-[#2A2825]">
            <span className="text-[#C5A059]" aria-hidden="true">★</span>
            {salon.rating}
          </div>
        </div>

        {/* Reviews */}
        <p className="mt-3 text-xs text-[#8A8379]">
          {salon.reviews} customer reviews
        </p>

        {/* Services */}
        <div className="mt-5">
          <h4 className="text-sm font-semibold text-[#2A2825]">
            Services
          </h4>

          <div className="mt-3 flex flex-wrap gap-2">
            {salon.services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-[#DCD4C0] bg-transparent px-3.5 py-1.5 text-xs font-medium text-[#4A4640]"
              >
                {service}
              </span>
            ))}
          </div>
        </div>


        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-3">

          <Link
            to={`/salons/${salon.id}`}
            className="flex items-center justify-center rounded-xl border border-[#DCD4C0] px-3 py-3 text-sm font-semibold text-[#2A2825] transition hover:bg-[#F4EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A2825]"
          >
            View Details
          </Link>

          <Link
            to={`/salons/${salon.id}?section=booking`}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#262421] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#3A3733] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#262421]"
          >
            Book Slot
            <span aria-hidden="true">→</span>
          </Link>

        </div>
      </div>
    </article>
  );
};

export default SalonCard;
