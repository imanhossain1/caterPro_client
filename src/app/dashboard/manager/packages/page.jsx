"use client";

import Link from "next/link";
import { useState } from "react";

const initialPackages = [
  {
    id: 1,
    name: "Wedding Premium Package",
    category: "Wedding",
    price: 850,
    guests: 100,
    status: "Available",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622",
  },
  {
    id: 2,
    name: "Birthday Party Package",
    category: "Birthday",
    price: 550,
    guests: 30,
    status: "Available",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3",
  },
  {
    id: 3,
    name: "Corporate Event Package",
    category: "Corporate",
    price: 700,
    guests: 50,
    status: "Unavailable",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3",
  },
];

export default function ManagerPackagesPage() {
  const [packages, setPackages] = useState(initialPackages);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this package?"
    );

    if (confirmDelete) {
      setPackages(packages.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Dashboard / Packages</p>

          <h1 className="text-2xl font-bold text-[#12372a] mt-2">
            My Catering Packages
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your catering packages and menu information.
          </p>
        </div>

        <Link
          href="/dashboard/manager/packages/create"
          className="bg-[#12372a] text-white px-5 py-3 rounded-xl font-medium hover:bg-[#1b513b]"
        >
          + Create Package
        </Link>
      </div>

      {/* Package Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {packages.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-5 space-y-4">
              <div className="flex justify-between items-center gap-2">
                <span className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full">
                  {item.category}
                </span>

                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    item.status === "Available"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#12372a]">
                  {item.name}
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Minimum Guests: {item.guests}
                </p>
              </div>

              <div className="flex justify-between items-center border-t pt-4">
                <div>
                  <p className="text-xs text-gray-500">Price Per Person</p>

                  <h3 className="text-xl font-bold text-[#12372a]">
                    ৳{item.price}
                  </h3>
                </div>

                <Link
                  href={`/dashboard/manager/packages/${item.id}`}
                  className="text-sm font-medium text-[#12372a] border border-[#12372a] px-4 py-2 rounded-lg"
                >
                  View Details
                </Link>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/dashboard/manager/packages/${item.id}/edit`}
                  className="flex-1 text-center bg-blue-50 text-blue-700 py-2 rounded-lg font-medium"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {packages.length === 0 && (
        <div className="bg-white rounded-xl p-10 text-center border">
          <h2 className="text-xl font-semibold text-gray-700">
            No Packages Found
          </h2>
          <p className="text-gray-500 mt-2">
            Create your first catering package.
          </p>
        </div>
      )}
    </div>
  );
}