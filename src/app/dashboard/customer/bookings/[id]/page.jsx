
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import { useSession, authClient } from "@/lib/auth-client";
import { getBookingById } from "@/lib/api";

export default function BookingDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const id = params?.id;

  const { data: session, isPending } = useSession();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Booking Details Load
  useEffect(() => {
    let isMounted = true;

    async function loadBooking() {
      try {
        setLoading(true);
        setError("");

        // Login Check
        if (!session?.user) {
          router.push("/login");
          return;
        }

        if (!id) {
          throw new Error("Booking ID পাওয়া যায়নি।");
        }

        // Better Auth থেকে JWT Token নেওয়া
        const tokenResult = await authClient.token();

        if (
          tokenResult.error ||
          !tokenResult.data?.token
        ) {
          throw new Error("JWT Token পাওয়া যায়নি। আবার Login করো।");
        }

        const token = tokenResult.data.token;

        console.log("Booking Details Token Available:", !!token);

        // Booking ID এবং JWT Token দিয়ে Details Load
        const result = await getBookingById(id, token);

        if (isMounted) {
          setBooking(result?.booking || result);
        }

      } catch (err) {
        console.error("BOOKING DETAILS ERROR:", err);

        if (isMounted) {
          setError(
            err.message || "Failed to load booking details"
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (!isPending && id) {
      loadBooking();
    }

    return () => {
      isMounted = false;
    };

  }, [id, session, isPending, router]);

  // Date Format
  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "N/A";
    }

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // Currency Format
  const formatPrice = (amount) => {
    return Number(amount || 0).toLocaleString("en-BD");
  };

  // Status Style
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "bg-green-100 text-green-700";

      case "pending":
      case "requested":
        return "bg-orange-100 text-orange-700";

      case "preparation":
        return "bg-yellow-100 text-yellow-700";

      case "in progress":
      case "in-progress":
        return "bg-blue-100 text-blue-700";

      case "completed":
        return "bg-emerald-100 text-emerald-700";

      case "cancelled":
      case "rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Loading
  if (isPending || loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fffdf7]">
        <span className="loading loading-spinner loading-lg text-orange-500"></span>

        <p className="mt-3 text-gray-500">
          Loading booking details...
        </p>
      </div>
    );
  }

  // Error
  if (error || !booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fffdf7] px-5">

        <h2 className="text-2xl font-bold text-red-600">
          Booking Not Found
        </h2>

        <p className="text-gray-500 mt-2 text-center">
          {error || "Unable to find this booking."}
        </p>

        <Link
          href="/dashboard/customer/bookings"
          className="mt-5 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
        >
          Back to My Bookings
        </Link>

      </div>
    );
  }

  // Included Menu
  const menu = Array.isArray(booking.includedMenu)
    ? booking.includedMenu
    : [];

  // Total Amount
  const totalAmount =
    booking.totalAmount ||
    Number(booking.pricePerPerson || 0) *
      Number(booking.guestCount || 0);

  const bookingStatus = booking.status?.toLowerCase();
  const paymentStatus = booking.paymentStatus?.toLowerCase();

  // Main UI
  return (
    <div className="min-h-screen bg-[#fffdf7] px-5 py-10">

      <div className="max-w-4xl mx-auto">

        {/* Breadcrumb */}
        <div className="mb-8">

          <div className="text-sm text-gray-500 mb-4">

            <Link
              href="/dashboard/customer"
              className="hover:text-orange-500"
            >
              Dashboard
            </Link>

            {" / "}

            <Link
              href="/dashboard/customer/bookings"
              className="hover:text-orange-500"
            >
              My Bookings
            </Link>

            {" / Details"}

          </div>

          <h1 className="text-3xl font-bold text-[#12372a]">
            Booking Details
          </h1>

          <p className="text-gray-500 mt-2">
            View your catering booking information.
          </p>

          <p className="text-sm text-gray-500 mt-4 break-all">
            Booking ID: #{booking._id || booking.id}
          </p>

        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">

          {/* Package Information */}
          <div className="flex flex-wrap justify-between items-start gap-4">

            <div>

              <h2 className="text-2xl font-bold text-[#12372a]">
                {booking.packageName || "Catering Package"}
              </h2>

              <p className="text-gray-500 mt-2">
                {booking.eventType || "Event"}
              </p>

            </div>

            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold capitalize ${getStatusStyle(
                booking.status
              )}`}
            >
              {booking.status || "Unknown"}
            </span>

          </div>

          <div className="border-t border-gray-100 my-7"></div>

          {/* Event Information */}
          <h3 className="text-xl font-bold text-[#12372a] mb-5">
            Event Information
          </h3>

          <div className="grid sm:grid-cols-2 gap-6">

            <div>
              <p className="text-sm text-gray-500">
                Event Date
              </p>

              <p className="font-semibold text-[#12372a] mt-1">
                {formatDate(booking.eventDate)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Event Location
              </p>

              <p className="font-semibold text-[#12372a] mt-1">
                {booking.eventLocation || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Total Guests
              </p>

              <p className="font-semibold text-[#12372a] mt-1">
                {booking.guestCount || 0}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Contact Phone
              </p>

              <p className="font-semibold text-[#12372a] mt-1">
                {booking.contactPhone || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Price Per Person
              </p>

              <p className="font-semibold text-[#12372a] mt-1">
                ৳{formatPrice(booking.pricePerPerson)}
              </p>
            </div>

          </div>

          {/* Included Menu */}
          <div className="border-t border-gray-100 my-7"></div>

          <h3 className="text-xl font-bold text-[#12372a] mb-5">
            Included Menu
          </h3>

          {menu.length > 0 ? (

            <div className="grid sm:grid-cols-2 gap-3">

              {menu.map((item, index) => {

                const menuName =
                  typeof item === "string"
                    ? item
                    : item.name || item.itemName || "Menu Item";

                return (
                  <div
                    key={item._id || index}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="text-green-600 font-bold">
                      ✓
                    </span>

                    {menuName}
                  </div>
                );

              })}

            </div>

          ) : (

            <p className="text-gray-500">
              Menu information is not available.
            </p>

          )}

          {/* Special Requirements */}
          {booking.specialRequirements && (

            <div className="mt-7 bg-orange-50 p-4 rounded-xl">

              <p className="font-semibold text-[#12372a]">
                Special Instructions:
              </p>

              <p className="text-gray-600 mt-2">
                {booking.specialRequirements}
              </p>

            </div>

          )}

          {/* Payment Summary */}
          <div className="border-t border-gray-100 my-7"></div>

          <h3 className="text-xl font-bold text-[#12372a] mb-5">
            Payment Summary
          </h3>

          <div className="space-y-4">

            <div className="flex justify-between text-gray-600 gap-3">

              <span>Guests × Price</span>

              <span>
                {booking.guestCount} × ৳
                {formatPrice(booking.pricePerPerson)}
              </span>

            </div>

            <div className="flex justify-between items-center border-t pt-4">

              <span className="font-bold text-[#12372a]">
                Total Amount
              </span>

              <span className="text-2xl font-bold text-[#12372a]">
                ৳{formatPrice(totalAmount)}
              </span>

            </div>

            <div className="flex justify-between items-center">

              <span className="text-gray-500">
                Payment Status
              </span>

              <span
                className={`font-semibold capitalize ${
                  paymentStatus === "paid"
                    ? "text-green-600"
                    : "text-orange-600"
                }`}
              >
                {booking.paymentStatus || "Unpaid"}
              </span>

            </div>

          </div>

          {/* Payment Notice */}
          {bookingStatus !== "completed" &&
            paymentStatus !== "paid" && (

              <div className="mt-6 bg-orange-50 text-orange-700 p-4 rounded-xl text-sm">
                Payment will be available after your event is completed.
              </div>

            )}

          {bookingStatus === "completed" &&
            paymentStatus !== "paid" && (

              <div className="mt-6 bg-green-50 text-green-700 p-4 rounded-xl text-sm">
                Your event is completed. You can now proceed with payment.
              </div>

            )}

          {paymentStatus === "paid" && (

            <div className="mt-6 bg-green-50 text-green-700 p-4 rounded-xl text-sm">
              Payment completed successfully.
            </div>

          )}

        </div>

        {/* Back Button */}
        <Link
          href="/dashboard/customer/bookings"
          className="inline-block mt-6 text-orange-600 font-semibold hover:underline"
        >
          ← Back to My Bookings
        </Link>

      </div>

    </div>
  );
}
