import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-[#fffdf7] px-5 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

        {/* Left Content */}
        <div>
          <p className="mb-4 font-semibold text-orange-600">
            ✦ MAKE EVERY EVENT SPECIAL
          </p>

          <h1 className="text-4xl font-extrabold leading-tight text-green-950 md:text-6xl">
            Delicious Food,
            <span className="text-orange-500"> Beautiful</span> Moments.
          </h1>

          <p className="mt-5 max-w-lg leading-7 text-gray-600">
            Fresh food, beautiful presentation and trusted catering
            services for your special celebrations.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/packages"
              className="rounded-full bg-green-950 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Explore Packages →
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-green-950 px-6 py-3 font-semibold text-green-950 transition hover:bg-green-950 hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1555244162-803834f70033?w=900"
            alt="Beautiful catering food arrangement"
            className="h-[320px] w-full rounded-3xl object-cover shadow-xl md:h-[460px]"
          />
        </div>

      </div>
    </section>
  );
}