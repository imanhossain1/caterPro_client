
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { getMyBookings } from "@/lib/api";

export default function CustomerBookingsPage() {
  const { data: session, isPending: sessionLoading } = useSession();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Customer-এর Email দিয়ে Booking Load
  useEffect(() => {
    const loadBookings = async () => {
      if (sessionLoading) return;

      const email = session?.user?.email;

      if (!email) {
        setLoading(false);
        setError("Please login to see your bookings.");
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await getMyBookings(email);
        setBookings(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, [session, sessionLoading]);

  // Date Format
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // Status Color
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "bg-green-100 text-green-700";

      case "pending":
        return "bg-orange-100 text-orange-700";

      case "preparation":
        return "bg-yellow-100 text-yellow-700";

      case "in progress":
        return "bg-blue-100 text-blue-700";

      case "completed":
        return "bg-emerald-100 text-emerald-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#fffdf7] px-6 py-10">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <Link
            href="/dashboard/customer"
            className="text-orange-500 hover:underline"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="text-3xl font-bold text-[#12372a] mt-4">
            My Bookings
          </h1>

          <p className="text-gray-500 mt-2">
            Manage and track all your catering bookings.
          </p>
        </div>

        {/* Loading */}
        {(sessionLoading || loading) && (
          <div className="text-center py-20">
            <span className="loading loading-spinner loading-lg text-orange-500"></span>
            <p className="text-gray-500 mt-3">
              Loading your bookings...
            </p>
          </div>
        )}

        {/* Error */}
        {!sessionLoading && !loading && error && (
          <div className="bg-red-50 text-red-600 p-5 rounded-xl text-center">
            {error}
          </div>
        )}

        {/* Empty Booking */}
        {!sessionLoading &&
          !loading &&
          !error &&
          bookings.length === 0 && (
            <div className="bg-white rounded-xl p-10 text-center shadow-sm">
              <h2 className="text-xl font-bold text-[#12372a]">
                No Bookings Found
              </h2>

              <p className="text-gray-500 mt-2">
                You have not created any catering bookings yet.
              </p>

              <Link
                href="/packages"
                className="inline-block mt-5 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
              >
                Explore Packages
              </Link>
            </div>
          )}

        {/* Booking Cards */}
        {!sessionLoading &&
          !loading &&
          !error &&
          bookings.length > 0 && (
            <>
              <p className="text-gray-600 mb-5">
                Total Bookings:{" "}
                <span className="font-bold text-[#12372a]">
                  {bookings.length}
                </span>
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                  >
                    <div className="flex justify-between items-center gap-3">
                      <h2 className="text-xl font-bold text-[#12372a]">
                        {booking.eventType}
                      </h2>

                      <span
                        className={`text-xs px-3 py-1 rounded-full capitalize ${getStatusStyle(
                          booking.status
                        )}`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="mt-6 space-y-3 text-sm">
                      <p>
                        <span className="text-gray-500">Package:</span>{" "}
                        {booking.packageName}
                      </p>

                      <p>
                        <span className="text-gray-500">Event Date:</span>{" "}
                        {formatDate(booking.eventDate)}
                      </p>

                      <p>
                        <span className="text-gray-500">Location:</span>{" "}
                        {booking.eventLocation}
                      </p>

                      <p>
                        <span className="text-gray-500">Guests:</span>{" "}
                        {booking.guestCount}
                      </p>

                      <p>
                        <span className="text-gray-500">Total Amount:</span>{" "}
                        <span className="font-bold text-[#12372a]">
                          ৳{booking.totalAmount}
                        </span>
                      </p>

                      <p>
                        <span className="text-gray-500">Payment:</span>{" "}
                        <span className="font-semibold capitalize">
                          {booking.paymentStatus}
                        </span>
                      </p>
                    </div>

                    <Link
                      href={`/dashboard/customer/bookings/${booking._id}`}
                      className="block text-center w-full mt-6 border border-[#12372a] text-[#12372a] py-2 rounded-lg hover:bg-[#12372a] hover:text-white transition"
                    >
                      View Details →
                    </Link>
                  </div>
                ))}
              </div>
            </>
          )}
      </div>
    </div>
  );
}
