import { useState } from "react";
import SalonCard from "../components/SalonCard";
import SalonDetailsModal from "../components/modals/SalonDetailsModal";
import { salons } from "../data/salons";

function HomeScreen() {
  const [selectedSalon, setSelectedSalon] = useState(null);
  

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
