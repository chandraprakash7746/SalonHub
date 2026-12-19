function SalonAboutBooking({ salon }) {
  return (
    <section id="about" className="mt-20">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#E5DEC9] bg-white px-6 py-10 text-center shadow-sm sm:px-12 sm:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
          About the Salon
        </p>

        <h2 className="mt-3 font-serif text-3xl font-medium text-[#2A2825] sm:text-4xl">
          {salon.name}
        </h2>

        <div className="mx-auto mt-4 h-px w-16 bg-[#D4AF37]/60" />

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#6E685F]">
          Welcome to {salon.name}, located in {salon.location}. Discover
          professional salon services in a calm, welcoming environment.
          Explore our signature offerings and find the right experience
          tailored for your style.
        </p>
      </div>
    </section>
  );
}

export default SalonAboutBooking;