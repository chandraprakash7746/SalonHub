function SalonReviews({ rating, totalReviews, reviews = [] }) {
  return (
    <section id="reviews" className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            Customer feedback
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#2A2825]">
            Reviews & Ratings
          </h2>
        </div>

        <div className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2.5 text-sm">
          <span className="font-bold text-[#D4AF37]">★</span>
          <strong className="ml-1.5 text-[#2A2825]">{rating}/5</strong>
          <span className="ml-2 text-[#8A8379]">({totalReviews} reviews)</span>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-xl border border-[#E5DEC9] bg-white p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-[#2A2825]">{review.name}</h3>
              <span className="text-sm text-[#D4AF37]">
                {"★".repeat(review.rating)}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#6E685F]">
              {review.comment}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SalonReviews;