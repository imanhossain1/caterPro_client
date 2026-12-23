
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllPackages } from "@/lib/api";

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPackages = async () => {
      try {
        setPackages(await getAllPackages());
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadPackages();
  }, []);

  // Search and Filter
  const categories = [
    "All",
    ...new Set(packages.map((item) => item.category).filter(Boolean)),
  ];

  const filteredPackages = packages.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || item.category === category;

    const matchPrice =
      price === "All" ||
      (price === "low" && item.pricePerPerson <= 500) ||
      (price === "medium" && item.pricePerPerson > 500 && item.pricePerPerson <= 800) ||
      (price === "high" && item.pricePerPerson > 800);

    return matchSearch && matchCategory && matchPrice;
  });

  return (
    <section className="min-h-screen bg-[#fffdf7] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="font-semibold text-orange-600">OUR CATERING PACKAGES</p>
          <h1 className="mt-2 text-3xl font-bold text-green-950 md:text-5xl">
            Choose Your Perfect Package
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            Delicious food and professional catering for every special occasion.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-10 grid gap-4 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-3">
          <input
            type="text"
            placeholder="Search packages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border px-4 py-3 outline-none"
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="rounded-lg border px-4 py-3 outline-none"
          >
            <option value="All">All Prices</option>
            <option value="low">৳500 or less</option>
            <option value="medium">৳501 - ৳800</option>
            <option value="high">Above ৳800</option>
          </select>
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-16 text-center text-green-900">
            Loading packages...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-16 text-center text-red-500">{error}</p>
        )}

        {/* Package Cards */}
        {!loading && !error && (
          <>
            <p className="mb-5 text-sm text-gray-500">
              Showing {filteredPackages.length} packages
            </p>

            {filteredPackages.length === 0 ? (
              <p className="py-16 text-center text-gray-500">
                No packages found.
              </p>
            ) : (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPackages.map((item) => (
                  <div
                    key={item._id}
                    className="overflow-hidden rounded-2xl border border-green-900/10 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-56 w-full object-cover"
                    />

                    <div className="p-6">
                      <h2 className="text-xl font-bold text-green-950">
                        {item.name}
                      </h2>

                      <p className="mt-3 text-sm leading-6 text-gray-500">
                        {item.description}
                      </p>

                      <div className="mt-5">
                        <h3 className="font-semibold text-green-950">
                          Included Menu
                        </h3>

                        <ul className="mt-3 space-y-2">
                          {item.menuItems?.slice(0, 4).map((food, index) => (
                            <li key={food._id || index} className="text-sm text-gray-600">
                              <span className="mr-2 text-orange-500">✓</span>
                              {food.name}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                        <div>
                          <p className="text-sm text-gray-500">Starting from</p>
                          <p className="text-2xl font-bold text-green-950">
                            ৳{item.pricePerPerson}
                            <span className="text-sm font-normal text-gray-500">/person</span>
                          </p>
                        </div>

                        <Link
                          href={`/packages/${item._id}`}
                          className="rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
