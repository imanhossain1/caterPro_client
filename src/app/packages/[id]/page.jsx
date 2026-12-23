
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getPackageById } from "@/lib/api";

export default function PackageDetailsPage() {
  const { id } = useParams();

  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPackage = async () => {
      try {
        const data = await getPackageById(id);
        setPackageData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) loadPackage();
  }, [id]);

  if (loading) {
    return <div className="py-32 text-center">Loading package...</div>;
  }

  if (error || !packageData) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold text-red-600">
          Package Not Found
        </h2>
        <Link href="/packages" className="mt-5 inline-block text-green-900">
          Back to Packages
        </Link>
      </div>
    );
  }

  const isAvailable = packageData.status === "available";

  return (
    <main className="min-h-screen bg-[#fffdf7] px-5 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-500">
          <Link href="/">Home</Link> /{" "}
          <Link href="/packages">Packages</Link> / {packageData.name}
        </div>

        <div className="grid gap-10 md:grid-cols-2">

          {/* Image */}
          <img
            src={packageData.image}
            alt={packageData.name}
            className="h-[350px] w-full rounded-2xl object-cover md:h-[450px]"
          />

          {/* Details */}
          <div className="flex flex-col justify-center">

            <p className="font-semibold uppercase text-orange-600">
              {packageData.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold text-green-950 md:text-4xl">
              {packageData.name}
            </h1>

            <p className="mt-5 leading-7 text-gray-600">
              {packageData.description}
            </p>

            {/* Availability */}
            <div className="mt-5">
              <span className={`rounded-full px-4 py-2 text-sm font-semibold ${
                isAvailable
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-600"
              }`}>
                {isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>

            {/* Price */}
            <div className="mt-7 rounded-xl bg-green-50 p-5">
              <p className="text-sm text-gray-500">Price Per Person</p>

              <h2 className="mt-1 text-3xl font-bold text-orange-600">
                ৳{packageData.pricePerPerson}
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Minimum Guests: {packageData.minimumGuests}
              </p>
            </div>

            {/* Menu */}
            <div className="mt-7">
              <h3 className="mb-3 text-xl font-bold text-green-950">
                Included Menu
              </h3>

              <div className="flex flex-wrap gap-2">
                {packageData.menuItems?.map((menu, index) => (
                  <span
                    key={menu._id || index}
                    className="rounded-full bg-green-50 px-4 py-2 text-sm text-green-900"
                  >
                    {menu.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Booking */}
            {isAvailable ? (
              <Link
                href={`/booking?packageId=${packageData._id}`}
                className="mt-8 rounded-xl bg-green-950 px-7 py-4 text-center font-semibold text-white transition hover:bg-orange-600"
              >
                Book This Package →
              </Link>
            ) : (
              <button
                disabled
                className="mt-8 cursor-not-allowed rounded-xl bg-gray-300 px-7 py-4 font-semibold text-gray-600"
              >
                Currently Unavailable
              </button>
            )}

            <Link
              href="/packages"
              className="mt-4 text-center text-gray-500 hover:text-orange-600"
            >
              ← Explore Other Packages
            </Link>

          </div>
        </div>
      </div>
    </main>
  );
}
