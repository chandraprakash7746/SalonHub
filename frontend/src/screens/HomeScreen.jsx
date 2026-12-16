import { useState } from "react";
import SalonCard from "../components/SalonCard";
import SalonDetailsModal from "../components/modals/SalonDetailsModal";

function HomeScreen() {
  const [selectedSalon, setSelectedSalon] = useState(null);
  const salons = [
    {
      id: 1,
      name: "Style Studio",
      rating: 4.8,
      reviews: 120,
      location: "MP Nagar, Bhopal",
      distance: "2.1 km",
      startingPrice: 299,
      image:
        "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900",
      services: ["Haircut", "Hair Spa", "Beard Styling"],
      badge: "Top Rated",
    },
    {
      id: 2,
      name: "Glow Lounge",
      rating: 4.5,
      reviews: 85,
      location: "Vijay Nagar, Indore",
      distance: "1.5 km",
      startingPrice: 399,
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900",
      services: ["Facial", "Skin Care", "Makeup"],
      badge: "Popular",
    },
    {
      id: 3,
      name: "Royal Salon",
      rating: 4.9,
      reviews: 143,
      location: "New Market, Bhopal",
      distance: "3.0 km",
      startingPrice: 249,
      image:
        "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d5?w=900",
      services: ["Haircut", "Beard Trim", "Hair Spa"],
      badge: "Best Rated",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="text-4xl font-bold text-stone-900">
          Welcome to SalonHub
        </h1>

        <p className="mt-4 text-lg text-stone-500">
          Salon Management & Booking SaaS
        </p>

        <div className="mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {salons.map((salon) => (
            <SalonCard
              key={salon.id}
              salon={salon}
              onViewDetails={setSelectedSalon}
            />
          ))}
        </div>

        {selectedSalon && (
          <SalonDetailsModal
            salon={selectedSalon}
            onClose={() => setSelectedSalon(null)}
          />
        )}
      </div>
    </main>
  );
}

export default HomeScreen;
