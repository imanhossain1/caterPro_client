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
    if (!id) return;
    let active = true;

    const loadPackage = async () => {
      try {
        const data = await getPackageById(id);
        if (active) setPackageData(data);
      } catch (err) {
        if (active) setError(err?.message || "Failed to load package");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadPackage();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#fffdf7]">
        <span className="loading loading-spinner loading-lg text-orange-500"></span>
      </div>
    );
  }

  if (error || !packageData) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fffdf7] px-4 text-center">
        <h2 className="text-2xl font-bold text-error">Package Not Found</h2>
        <p className="mt-2 text-sm text-gray-500">{error || "এই প্যাকেজটি পাওয়া যায়নি।"}</p>
        <Link href="/packages" className="btn btn-outline mt-5">
          ← Back to Packages
        </Link>
      </div>
    );
  }

  const isAvailable = packageData.status === "available";

  return (
    <main className="min-h-screen bg-[#fffdf7] px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Breadcrumb */}
        <div className="breadcrumbs text-sm text-gray-500">
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/packages">Packages</Link></li>
            <li className="font-medium text-green-950">{packageData.name}</li>
          </ul>
        </div>

        {/* Main DaisyUI Card */}
        <div className="card lg:card-side overflow-hidden border border-orange-100 bg-base-100 shadow-lg">
          {/* Image */}
          <figure className="relative lg:w-1/2">
            <img
              src={packageData.image}
              alt={packageData.name}
              className="h-[320px] w-full object-cover lg:h-full"
            />
            <span
              className={`badge absolute left-4 top-4 border-none px-4 py-3 font-semibold ${
                isAvailable
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {isAvailable ? "Available" : "Unavailable"}
            </span>
          </figure>

          {/* Details */}
          <div className="card-body justify-center p-6 md:p-10 lg:w-1/2">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
              {packageData.category || "Catering Package"}
            </p>

            <h1 className="card-title mt-1 text-3xl font-extrabold text-green-950 md:text-4xl">
              {packageData.name}
            </h1>

            <p className="mt-3 leading-relaxed text-gray-600">
              {packageData.description}
            </p>

            {/* Price & Min Guests (DaisyUI Stats) */}
            <div className="stats stats-horizontal mt-5 w-full border border-green-100 bg-green-50/70 shadow-sm">
              <div className="stat px-4 py-3">
                <div className="stat-title text-xs text-gray-500">Price Per Person</div>
                <div className="stat-value text-2xl text-orange-600">
                  ৳{packageData.pricePerPerson}
                </div>
              </div>
              <div className="stat px-4 py-3">
                <div className="stat-title text-xs text-gray-500">Minimum Guests</div>
                <div className="stat-value text-2xl text-green-950">
                  {packageData.minimumGuests}
                </div>
              </div>
            </div>

            {/* Included Menu */}
            {packageData.menuItems?.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-green-950">
                  Included Menu
                </h3>
                <div className="flex flex-wrap gap-2">
                  {packageData.menuItems.map((menu, index) => (
                    <span
                      key={menu._id || index}
                      className="badge badge-lg border-green-200 bg-green-50 text-green-900"
                    >
                      {menu.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="card-actions mt-8 flex-col gap-3">
              {isAvailable ? (
                <Link
                  href={`/booking?packageId=${packageData._id}`}
                  className="btn w-full border-none bg-green-950 text-white hover:bg-orange-600"
                >
                  Book This Package →
                </Link>
              ) : (
                <button disabled className="btn w-full btn-disabled">
                  Currently Unavailable
                </button>
              )}

              <Link
                href="/packages"
                className="btn btn-ghost btn-sm mx-auto text-gray-500 hover:text-orange-600"
              >
                ← Explore Other Packages
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}