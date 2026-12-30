
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast";

// import { useSession } from "@/lib/auth-client";
import { authClient, useSession } from "@/lib/auth-client";
import { getManagerPackageById } from "@/lib/api";

export default function ManagerPackageDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data: session, isPending } = useSession();

  console.log('data sesstion ',session)

  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);

  // নির্দিষ্ট Package-এর Details Load
// নির্দিষ্ট Package-এর Details Load
useEffect(() => {
  if (isPending) return;

  if (!session?.user) {
    setLoading(false);
    return;
  }

  const loadPackageDetails = async () => {
    try {
      setLoading(true);

      // BetterAuth থেকে JWT Token নেওয়া
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication token not found");
      }

      const token = data.token;

      // Backend API থেকে নির্দিষ্ট Package Details Load
      const packageDetails = await getManagerPackageById(id, token);

      setPackageData(packageDetails);

    } catch (error) {
      console.error("Manager Package Details Error:", error);

      toast.error(error.message || "Failed to load package");

      setPackageData(null);

    } finally {
      setLoading(false);
    }
  };

  if (id) {
    loadPackageDetails();
  }

}, [id, session, isPending]);
  // Loading
  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
        <p className="ml-3">Loading package details...</p>
      </div>
    );
  }

  // Package Not Found
  if (!packageData) {
    return (
      <div className="p-6 text-center">
        <Toaster position="top-right" />

        <h2 className="text-2xl font-bold">
          Package Not Found
        </h2>

        <p className="text-gray-500 mt-2">
          Package information could not be loaded.
        </p>

        <Link
          href="/dashboard/manager/packages"
          className="btn btn-primary mt-5"
        >
          Back to Packages
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h1 className="text-2xl font-bold">
            Package Details
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            View your catering package information.
          </p>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/dashboard/manager/packages/edit/${id}`}
            className="btn btn-primary btn-sm"
          >
            Edit Package
          </Link>

          <Link
            href="/dashboard/manager/packages"
            className="btn btn-outline btn-sm"
          >
            Back
          </Link>
        </div>
      </div>

      {/* Main Package Information */}
      <div className="bg-base-100 border rounded-xl shadow-sm overflow-hidden">

        {/* Package Image */}
        {packageData.image ? (
          <img
            src={packageData.image}
            alt={packageData.name}
            className="w-full h-56 md:h-80 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-base-200 flex items-center justify-center">
            <p className="text-gray-500">No Package Image</p>
          </div>
        )}

        <div className="p-5 md:p-7 space-y-6">

          {/* Name and Description */}
          <div>
            <div className="flex flex-wrap justify-between gap-3">
              <h2 className="text-2xl font-bold">
                {packageData.name}
              </h2>

              <span
                className={`badge ${
                  packageData.status === "available"
                    ? "badge-success"
                    : "badge-warning"
                }`}
              >
                {packageData.status}
              </span>
            </div>

            <p className="text-gray-500 mt-3">
              {packageData.description}
            </p>
          </div>

          <div className="divider my-2"></div>

          {/* Package Information */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Package Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

              <div className="bg-base-200 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Category</p>
                <p className="font-semibold mt-1">
                  {packageData.category || "Not specified"}
                </p>
              </div>

              <div className="bg-base-200 p-4 rounded-lg">
                <p className="text-sm text-gray-500">
                  Price Per Person
                </p>
                <p className="font-semibold mt-1">
                  ৳{packageData.pricePerPerson ?? 0}
                </p>
              </div>

              <div className="bg-base-200 p-4 rounded-lg">
                <p className="text-sm text-gray-500">
                  Minimum Guests
                </p>
                <p className="font-semibold mt-1">
                  {packageData.minGuests ?? 0} Guests
                </p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div>
            <h3 className="text-lg font-bold">
              Additional Information
            </h3>

            <p className="text-gray-600 mt-2 whitespace-pre-line">
              {packageData.additionalInfo ||
                "No additional information available."}
            </p>
          </div>

          <div className="divider my-2"></div>

          {/* Menu Items */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Package Menu Items
            </h3>

            {packageData.menuItems?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {packageData.menuItems.map((item, index) => (
                  <div
                    key={item._id || index}
                    className="border rounded-lg p-4"
                  >
                    <h4 className="font-semibold">
                      {item.name || item.title || `Menu Item ${index + 1}`}
                    </h4>

                    {item.category && (
                      <p className="text-sm text-primary mt-1">
                        {item.category}
                      </p>
                    )}

                    {item.description && (
                      <p className="text-sm text-gray-500 mt-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">
                No menu items added to this package.
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
       