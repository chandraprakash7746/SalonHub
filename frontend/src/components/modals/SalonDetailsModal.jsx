import { useEffect } from "react";


const SalonDetailsModal = ({salon, onClose}) => {
  // if(!salon) return null;

  useEffect(() => {
    function handleKeyDown(event){
      if(event.key === "Escape"){
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
       
    }
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    onClick={onClose}
    >
            <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
            >
              {/* Salon Image */}
              <div className="h-56 w-full">
                <img
                  src={salon.image}
                  alt={`${salon.name} salon`}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close salon details"
                className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-900 shadow hover:bg-stone-100"
              >
                ✕
              </button>

              {/* Salon Information */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold text-stone-900">
                      {salon.name}
                    </h2>

                    <p className="mt-2 text-sm text-stone-500">
                      📍 {salon.location}
                    </p>
                  </div>

                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    {salon.badge}
                  </span>
                </div>

                {/* Rating and Price */}
                <div className="mt-5 flex items-center justify-between">
                  <p className="font-semibold text-stone-700">
                    ⭐ {salon.rating}
                    <span className="ml-1 text-sm font-normal text-stone-500">
                      ({salon.reviews} reviews)
                    </span>
                  </p>

                  <p className="text-lg font-bold text-stone-900">
                    ₹{salon.startingPrice}+
                  </p>
                </div>

                {/* Services */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-stone-900">
                    Available Services
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {salon.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-full bg-stone-100 px-4 py-2 text-sm text-stone-700"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-7 w-full rounded-xl bg-stone-900 px-5 py-3 font-semibold text-white transition hover:bg-stone-700"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
  )
}

export default SalonDetailsModal