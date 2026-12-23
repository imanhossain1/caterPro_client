"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getAllPackages } from "@/lib/api";

export default function PopularPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Backend থেকে Package Data Load
  useEffect(() => {
    const loadPackages = async () => {
      try {
        const data = await getAllPackages();

        // শুধু Featured Packages দেখাবে
        const featuredPackages = data.filter(
          (item) => item.isFeatured
        );

        setPackages(featuredPackages);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadPackages();
  }, []);

  return (
    <section className="bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="font-semibold text-orange-600">
            OUR PACKAGES
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-950 md:text-4xl">
            Popular Catering Packages
          </h2>

          <p className="mt-3 text-gray-500">
            Delicious menus for every special occasion.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center">
            <p className="font-medium text-green-900">
              Loading catering packages...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="py-16 text-center">
            <p className="text-red-500">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-green-900 px-5 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && packages.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-gray-500">
              No featured packages available right now.
            </p>

            <Link
              href="/packages"
              className="mt-4 inline-block font-semibold text-orange-600"
            >
              Explore All Packages →
            </Link>
          </div>
        )}

        {/* Package Cards */}
        {!loading && !error && packages.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {packages.map((item) => (
              <div
                key={item._id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-[#fffdf7] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Package Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">

                  {/* Name and Price */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-green-950">
                      {item.name}
                    </h3>

                    <p className="shrink-0 font-bold text-orange-600">
                      ৳{item.pricePerPerson}
                      <span className="text-xs text-gray-500">
                        {" "} / person
                      </span>
                    </p>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-sm text-gray-600">
                    {item.description}
                  </p>

                  {/* Category */}
                  <p className="mt-3 text-sm font-medium text-green-800">
                    {item.category}
                  </p>

                  {/* Minimum Guests */}
                  <p className="mt-2 text-sm text-gray-500">
                    Minimum Guests: {item.minimumGuests}
                  </p>

                  {/* Menu Items */}
                  <div className="mt-3">
                    <p className="mb-2 text-sm font-semibold text-green-950">
                      Included Menu:
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.menuItems?.slice(0, 4).map((menu, index) => (
                        <span
                          key={index}
                          className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-800"
                        >
                          {menu.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Details Link */}
                  <Link
                    href={`/packages/${item._id}`}
                    className="mt-5 inline-block font-semibold text-green-950 hover:text-orange-600"
                  >
                    View Details →
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* All Packages Button */}
        {!loading && !error && packages.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              href="/packages"
              className="inline-block rounded-lg bg-green-950 px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Explore All Packages
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}