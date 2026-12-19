function SalonGallery({ salonName, images = [] }) {
  return (
    <section id="gallery" className="mt-20">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
          Take a look
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#2A2825]">
          Salon Gallery
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {images.map((image, index) => (
          <div
            key={image}
            className={`overflow-hidden rounded-xl border border-[#E5DEC9] ${
              index === 0 ? "col-span-2 lg:col-span-1" : ""
            }`}
          >
            <img
              src={image}
              alt={`${salonName} gallery ${index + 1}`}
              loading="lazy"
              className="h-56 w-full object-cover transition duration-500 hover:scale-105 sm:h-64"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default SalonGallery;