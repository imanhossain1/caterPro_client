import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-[#fffdf7] text-gray-700">

      {/* About Hero Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-orange-500 font-semibold mb-3">
              ABOUT CATERPRO
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-[#12372a] leading-tight">
              Making Every Event
              <span className="text-orange-500"> Delicious</span>
            </h1>

            <p className="mt-6 text-gray-600 leading-7">
              CaterPro makes event catering simple and enjoyable.
              We connect customers with professional catering
              services for weddings, birthdays and special events.
            </p>

            <Link
              href="/packages"
              className="inline-block mt-8 bg-[#12372a] text-white px-7 py-3 rounded-lg hover:bg-orange-500 transition"
            >
              Explore Our Packages
            </Link>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1555244162-803834f70033?w=900"
              alt="CaterPro catering service"
              className="w-full h-[350px] object-cover rounded-2xl"
            />
          </div>

        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">

          <p className="text-orange-500 font-semibold mb-3">
            OUR STORY
          </p>

          <h2 className="text-3xl font-bold text-[#12372a]">
            Who We Are
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            CaterPro is an online catering service platform.
            Our goal is to make catering arrangements easier
            by bringing customers and professional catering
            managers together in one place.
          </p>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

          <div className="bg-[#f5f7ef] p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-[#12372a]">
              Our Mission
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              To provide an easy and reliable catering booking
              experience for every customer.
            </p>
          </div>

          <div className="bg-[#f5f7ef] p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-[#12372a]">
              Our Vision
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              To become a trusted online catering platform
              where customers can organize memorable events
              with confidence.
            </p>
          </div>

        </div>
      </section>

      {/* Our Services */}
      <section className="bg-white px-6 py-16">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-orange-500 font-semibold mb-3">
            WHAT WE OFFER
          </p>

          <h2 className="text-3xl font-bold text-[#12372a]">
            Our Catering Services
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

            <div className="p-7 border border-gray-100 rounded-xl">
              <h3 className="text-xl font-bold text-[#12372a]">
                Wedding Catering
              </h3>
              <p className="mt-3 text-gray-600">
                Delicious food arrangements for your special day.
              </p>
            </div>

            <div className="p-7 border border-gray-100 rounded-xl">
              <h3 className="text-xl font-bold text-[#12372a]">
                Birthday Parties
              </h3>
              <p className="mt-3 text-gray-600">
                Make birthday celebrations more memorable.
              </p>
            </div>

            <div className="p-7 border border-gray-100 rounded-xl">
              <h3 className="text-xl font-bold text-[#12372a]">
                Corporate Events
              </h3>
              <p className="mt-3 text-gray-600">
                Professional catering for business events.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#12372a] px-6 py-16 text-center">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-3xl font-bold text-white">
            Let's Make Your Event Special
          </h2>

          <p className="mt-4 text-gray-200">
            Contact us and tell us about your next event.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-8 bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition"
          >
            Contact Us
          </Link>

        </div>
      </section>

    </div>
  );
}