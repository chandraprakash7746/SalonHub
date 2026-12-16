import { useState } from "react";

const SalonCard = ({ salon, onViewDetails }) => {
  

  const [favorite, setFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Salon Image */}
      <div className="relative h-52 overflow-hidden">
        {imageError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-stone-100 text-stone-500">
            <span className="text-3xl">✂️</span>
            <p className="mt-2 text-sm font-medium">Image unavailable</p>
          </div>
        ) : (
          <img
            onError={() => setImageError(true)}
            src={salon.image}
            alt={`${salon.name} salon interior`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-stone-800 shadow-sm">
          {salon.badge}
        </span>

        <button
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full ${favorite === true ? "bg-white/95 text-xl text-rose-500" : "bg-stone-300 text-xl text-stone-700"} shadow-sm cursor-pointer`}
          aria-pressed={favorite}
          aria-label={favorite ? "Remove from favourites" : "Add to favourites"}
          onClick={() => setFavorite((previousFavorite) => !previousFavorite)}
        >
          {favorite === true ? "♥" : "♡"}
        </button>
      </div>

      {/* Salon Information */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-stone-900">{salon.name}</h3>

          <div className="flex shrink-0 items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-sm font-semibold text-amber-800">
            <span>★</span>
            {salon.rating}
          </div>
        </div>

        <p className="mt-2 text-sm text-stone-500">
          📍 {salon.location} · {salon.distance}
        </p>

        <p className="mt-3 text-xs text-stone-400">
          {salon.reviews} customer reviews
        </p>

        {/* Services */}
        <div className="mt-4 flex flex-wrap gap-2">
          {salon.services.map((service) => (
            <span
              key={service}
              className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600"
            >
              {service}
            </span>
          ))}
        </div>

        {/* Price and Action */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
          <div>
            <p className="text-xs text-stone-400">Starting from</p>
            <p className="text-xl font-bold text-stone-900">
              ₹{salon.startingPrice}
            </p>
          </div>

          <button 
          type="button"
          className="rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
          onClick={() => onViewDetails(salon)}
          >
            View Details →
          </button>
        </div>
      </div>
    </article>
  );
};

export default SalonCard;
