
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useSession, authClient } from "@/lib/auth-client";
import { getMyBookings } from "@/lib/api";

export default function CustomerBookingsPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    async function loadBookings() {
      try {
        const user = session?.user;

        if (!user) {
          router.push("/login");
          return;
        }

        // User Role Check
        console.log("User Role:", user.role);

        if (user.role !== "customer") {
          toast.error("Customer access only!");
          router.push("/dashboard");
          return;
        }

        // Better Auth JWT Token
        const tokenResult = await authClient.token();

        if (tokenResult.error || !tokenResult.data?.token) {
          throw new Error("Invalid or expired token. Please login again.");
        }

        const data = await getMyBookings(tokenResult.data.token );

        console.log("My Bookings:", data);
        setBookings(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Bookings Error:", error);
        toast.error(error.message || "Failed to load bookings.");
      } finally {
        setLoading(false);
      }
    }

    loadBookings();
  }, [session, isPending, router]);

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "N/A";

  const statusStyle = (status) => {
    const styles = {
      pending: "bg-amber-100 text-amber-700",
      requested: "bg-amber-100 text-amber-700",
      confirmed: "bg-green-100 text-green-700",
      preparation: "bg-yellow-100 text-yellow-700",
      "in progress": "bg-blue-100 text-blue-700",
      completed: "bg-emerald-100 text-emerald-700",
      rejected: "bg-red-100 text-red-700",
      cancelled: "bg-gray-100 text-gray-600",
    };

    return styles[status?.toLowerCase()] || "bg-gray-100 text-gray-600";
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="animate-pulse font-semibold text-orange-600">
          Loading your bookings...
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf3] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/dashboard/customer"
          className="font-medium text-orange-600 hover:text-orange-800"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8 mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
              Customer Dashboard
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
              My Bookings
            </h1>

            <p className="mt-2 text-gray-500">
              Manage and track your catering events.
            </p>
          </div>

          <Link
            href="/packages"
            className="rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-orange-700"
          >
            + New Booking
          </Link>
        </div>

        {/* Booking Count */}
        <div className="mb-7 rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Bookings</p>
          <h2 className="mt-2 text-3xl font-extrabold text-orange-600">
            {bookings.length}
          </h2>
        </div>

        {/* Empty State */}
        {bookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-orange-200 bg-white px-6 py-16 text-center">
            <div className="text-5xl">🍽️</div>

            <h2 className="mt-5 text-2xl font-bold text-gray-900">
              No Bookings Yet
            </h2>

            <p className="mt-2 text-gray-500">
              Explore our packages and plan your next event.
            </p>

            <Link
              href="/packages"
              className="mt-6 inline-block rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Explore Packages
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="flex flex-col rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-orange-500">
                      {booking.packageName || "Catering Package"}
                    </p>

                    <h2 className="mt-2 text-xl font-bold text-gray-900">
                      {booking.eventType}
                    </h2>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>
                </div>

                <div className="my-5 space-y-3 border-y border-gray-100 py-5 text-sm">
                  <p className="flex justify-between gap-3">
                    <span className="text-gray-500">Event Date</span>
                    <span className="font-medium text-gray-800">
                      {formatDate(booking.eventDate)}
                    </span>
                  </p>

                  <p className="flex justify-between gap-3">
                    <span className="text-gray-500">Location</span>
                    <span className="max-w-[60%] text-right font-medium text-gray-800">
                      {booking.eventLocation || "N/A"}
                    </span>
                  </p>

                  <p className="flex justify-between">
                    <span className="text-gray-500">Guests</span>
                    <span className="font-medium text-gray-800">
                      {booking.guestCount}
                    </span>
                  </p>

                  <p className="flex justify-between">
                    <span className="text-gray-500">Total Amount</span>
                    <span className="font-bold text-gray-900">
                      ৳{booking.totalAmount ?? 0}
                    </span>
                  </p>

                  <p className="flex justify-between">
                    <span className="text-gray-500">Payment</span>
                    <span className="font-semibold capitalize text-orange-600">
                      {booking.paymentStatus || "Unpaid"}
                    </span>
                  </p>
                </div>

                <Link
                  href={`/dashboard/customer/bookings/${booking._id}`}
                  className="mt-auto rounded-xl border border-orange-500 py-3 text-center font-semibold text-orange-600 transition hover:bg-orange-600 hover:text-white"
                >
                  View Booking Details →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
