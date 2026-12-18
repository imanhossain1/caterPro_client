const steps = [
  { number: "01", title: "Explore Packages", text: "Browse our catering packages and choose your favorite menu." },
  { number: "02", title: "Customize Menu", text: "Select food items and share your event requirements." },
  { number: "03", title: "Confirm Booking", text: "Our team contacts you to discuss and confirm your booking." },
  { number: "04", title: "Enjoy Your Event", text: "Relax and enjoy delicious food with professional service." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="font-semibold text-orange-600">SIMPLE PROCESS</p>
          <h2 className="mt-2 text-3xl font-bold text-green-950 md:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-gray-500">
            Book your perfect catering service in four easy steps.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="rounded-2xl border border-green-900/10 bg-[#fffdf7] p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="text-4xl font-extrabold text-orange-500/80">
                {step.number}
              </span>

              <h3 className="mt-5 text-lg font-bold text-green-950">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}