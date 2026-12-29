"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useSession } from "@/lib/auth-client";
import { getAllPackages } from "@/lib/api";

export default function CustomerPackagesPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;
    let active = true;

    async function load() {
      const user = session?.user;
      if (!user) return router.replace("/login");
      if (user.role !== "customer") {
        toast.error("Customer access only!");
        return router.replace("/dashboard");
      }

      try {
        const data = await getAllPackages();
        if (!active) return;
        const list = Array.isArray(data) ? data : data?.packages || data?.data || [];
        setPackages(list);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load packages.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [session, isPending, router]);

  if (isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf3]">
        <p className="animate-pulse font-semibold text-orange-600">
          Loading catering packages...
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf3] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/dashboard/customer"
            className="font-medium text-orange-600 hover:text-orange-800"
          >
            ← Back to Dashboard
          </Link>

          <Link
            href="/dashboard/customer/bookings"
            className="text-sm font-semibold text-gray-700 hover:text-orange-600"
          >
            My Bookings →
          </Link>
        </div>

        <div className="mb-8 mt-6">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
            Customer Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
            Explore Catering Packages
          </h1>
          <p className="mt-1 text-gray-500">
            Select a package to view details and submit a booking request.
          </p>
        </div>

        {packages.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-orange-200 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-bold text-gray-900">No Packages Found</h2>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => {
              const id = pkg._id || pkg.id;
              const price = pkg.pricePerPerson ?? pkg.price ?? 0;

              return (
                <div
                  key={id}
                  className="flex flex-col rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange-500">
                    {pkg.category || "Event Catering"}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-gray-900">
                    {pkg.title || pkg.name || pkg.packageName}
                  </h2>

                  {pkg.description && (
                    <p className="mt-2 line-clamp-3 text-sm text-gray-600">
                      {pkg.description}
                    </p>
                  )}

                  <div className="my-5 flex items-center justify-between border-y border-gray-100 py-4 text-sm">
                    <span className="text-gray-500">Price</span>
                    <span className="font-bold text-gray-900">
                      ৳{price}
                      {pkg.pricePerPerson ? " / guest" : ""}
                    </span>
                  </div>

                  <Link
                    href={`/dashboard/customer/packages/${id}`}
                    className="mt-auto rounded-xl border border-orange-500 py-3 text-center font-semibold text-orange-600 transition hover:bg-orange-600 hover:text-white"
                  >
                    Explore Details & Book →
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}