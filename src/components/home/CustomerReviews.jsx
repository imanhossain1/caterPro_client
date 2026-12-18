const reviews = [
  {
    name: "Sarah Ahmed",
    role: "Wedding Event",
    rating: 5,
    review:
      "Amazing food quality and excellent service. Everything was perfectly arranged for our wedding.",
    avatar: "SA",
  },
  {
    name: "Rahim Hasan",
    role: "Birthday Party",
    rating: 5,
    review:
      "The food was delicious and the team was very professional. Everyone enjoyed the party.",
    avatar: "RH",
  },
  {
    name: "Nusrat Jahan",
    role: "Corporate Event",
    rating: 5,
    review:
      "Great experience with CaterPro. The menu was customizable and delivery was right on time.",
    avatar: "NJ",
  },
];

export default function CustomerReviews() {
  return (
    <section className="bg-[#fffdf7] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="font-semibold text-orange-600">CUSTOMER FEEDBACK</p>

          <h2 className="mt-2 text-3xl font-bold text-green-950 md:text-4xl">
            What Our Customers Say
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Real experiences that make us proud to serve every special event.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-green-900/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-xl text-orange-500">
                {"★".repeat(item.rating)}
              </div>

              <p className="leading-7 text-gray-600">
                "{item.review}"
              </p>

              <div className="mt-7 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 font-bold text-green-900">
                  {item.avatar}
                </div>

                <div>
                  <h3 className="font-bold text-green-950">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}