
"use client";

import { useState } from "react";

const initialBookings = [
  {
    id: 1,
    customer: "Rahim Ahmed",
    email: "rahim@gmail.com",
    event: "Wedding",
    date: "25 December 2026",
    location: "Dhaka",
    guests: 150,
    package: "Wedding Premium Package",
    amount: 127500,
    status: "Pending",
  },
  {
    id: 2,
    customer: "Karim Hasan",
    email: "karim@gmail.com",
    event: "Birthday",
    date: "28 December 2026",
    location: "Comilla",
    guests: 50,
    package: "Birthday Party Package",
    amount: 27500,
    status: "Pending",
  },
  {
    id: 3,
    customer: "Nusrat Jahan",
    email: "nusrat@gmail.com",
    event: "Corporate",
    date: "30 December 2026",
    location: "Chittagong",
    guests: 100,
    package: "Corporate Event Package",
    amount: 70000,
    status: "Accepted",
  },
];

export default function ManagerBookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);

  const updateStatus = (id, status) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Dashboard / Booking Requests
        </p>

        <h1 className="text-2xl font-bold text-[#12372a] mt-2">
          Booking Requests
        </h1>

        <p className="text-gray-500 mt-2">
          Review and manage customer catering booking requests.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border rounded-2xl p-5">
          <p className="text-gray-500 text-sm">Total Requests</p>
          <h2 className="text-3xl font-bold mt-3 text-[#12372a]">
            {bookings.length}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-5">
          <p className="text-gray-500 text-sm">Pending Requests</p>
          <h2 className="text-3xl font-bold mt-3 text-orange-600">
            {bookings.filter((item) => item.status === "Pending").length}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-5">
          <p className="text-gray-500 text-sm">Accepted Requests</p>
          <h2 className="text-3xl font-bold mt-3 text-green-600">
            {bookings.filter((item) => item.status === "Accepted").length}
          </h2>
        </div>
      </div>

      {/* Booking List */}
      <div className="space-y-5">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#12372a]">
                  {booking.customer}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {booking.email}
                </p>
              </div>

              <span
                className={`h-fit px-4 py-2 rounded-full text-sm ${
                  booking.status === "Pending"
                    ? "bg-orange-50 text-orange-700"
                    : booking.status === "Accepted"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {booking.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
              <div>
                <p className="text-sm text-gray-500">Event Type</p>
                <p className="font-medium mt-1">{booking.event}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Event Date</p>
                <p className="font-medium mt-1">{booking.date}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium mt-1">{booking.location}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Guest Count</p>
                <p className="font-medium mt-1">{booking.guests} Guests</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Selected Package</p>
                <p className="font-medium mt-1">{booking.package}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Total Booking Amount</p>
                <p className="font-bold text-[#12372a] mt-1">
                  ৳{booking.amount.toLocaleString("en-BD")}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t mt-6 pt-5">
              <button
                onClick={() => updateStatus(booking.id, "Rejected")}
                disabled={booking.status !== "Pending"}
                className="px-5 py-2 rounded-lg bg-red-50 text-red-600 font-medium disabled:opacity-40"
              >
                Reject
              </button>

              <button
                onClick={() => updateStatus(booking.id, "Accepted")}
                disabled={booking.status !== "Pending"}
                className="px-5 py-2 rounded-lg bg-[#12372a] text-white font-medium disabled:opacity-40"
              >
                Accept Booking
              </button>
            </div>
          </div>
        ))}

        {bookings.length === 0 && (
          <div className="bg-white border rounded-2xl p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              No Booking Requests
            </h2>
            <p className="text-gray-500 mt-2">
              Customer booking requests will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
