const features = [
  {
    icon: "🥗",
    title: "Fresh & Quality Food",
    text: "Fresh ingredients and delicious meals for every special event.",
  },
  {
    icon: "👨‍🍳",
    title: "Professional Team",
    text: "Experienced catering professionals you can always trust.",
  },
  {
    icon: "🍽️",
    title: "Custom Food Menu",
    text: "Choose your favorite food items according to your needs.",
  },
  {
    icon: "⏰",
    title: "On-Time Service",
    text: "Reliable catering service to make your event stress-free.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#fffdf7] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="font-semibold text-orange-600">WHY CATERPRO</p>

          <h2 className="mt-2 text-3xl font-bold text-green-950 md:text-4xl">
            Why Choose Us?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            We bring fresh food, professional service and beautiful
            experiences to your special celebrations.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-green-900/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-3xl">
                {item.icon}
              </div>

              <h3 className="text-lg font-bold text-green-950">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}