
"use client";

import { useState } from "react";

const initialEvents = [
  {
    id: 1,
    customer: "Nusrat Jahan",
    email: "nusrat@gmail.com",
    event: "Wedding",
    date: "25 December 2026",
    location: "Dhaka",
    guests: 150,
    package: "Wedding Premium Package",
    amount: 127500,
    status: "Confirmed",
  },
  {
    id: 2,
    customer: "Rahim Ahmed",
    email: "rahim@gmail.com",
    event: "Birthday",
    date: "28 December 2026",
    location: "Comilla",
    guests: 50,
    package: "Birthday Party Package",
    amount: 27500,
    status: "Preparation",
  },
  {
    id: 3,
    customer: "Karim Hasan",
    email: "karim@gmail.com",
    event: "Corporate",
    date: "30 December 2026",
    location: "Chittagong",
    guests: 100,
    package: "Corporate Event Package",
    amount: 70000,
    status: "In Progress",
  },
];

export default function ManagerEventsPage() {
  const [events, setEvents] = useState(initialEvents);

  const updateStatus = (id, status) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, status } : event
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Dashboard / Events
        </p>

        <h1 className="text-2xl font-bold text-[#12372a] mt-2">
          Manage Events
        </h1>

        <p className="text-gray-500 mt-2">
          Track your confirmed catering events and update their progress.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {[
          {
            title: "Total Events",
            value: events.length,
            color: "text-[#12372a]",
          },
          {
            title: "Confirmed",
            value: events.filter((item) => item.status === "Confirmed").length,
            color: "text-blue-600",
          },
          {
            title: "In Progress",
            value: events.filter((item) => item.status === "In Progress").length,
            color: "text-orange-600",
          },
          {
            title: "Completed",
            value: events.filter((item) => item.status === "Completed").length,
            color: "text-green-600",
          },
        ].map((stat) => (
          <div key={stat.title} className="bg-white border rounded-2xl p-5">
            <p className="text-sm text-gray-500">{stat.title}</p>
            <h2 className={`text-3xl font-bold mt-3 ${stat.color}`}>
              {stat.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Event List */}
      <div className="space-y-5">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white border rounded-2xl p-5 sm:p-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#12372a]">
                  {event.event} Event
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Customer: {event.customer}
                </p>
                <p className="text-sm text-gray-500">
                  {event.email}
                </p>
              </div>

              <span
                className={`h-fit px-4 py-2 rounded-full text-sm ${
                  event.status === "Completed"
                    ? "bg-green-50 text-green-700"
                    : event.status === "In Progress"
                    ? "bg-orange-50 text-orange-700"
                    : event.status === "Preparation"
                    ? "bg-purple-50 text-purple-700"
                    : "bg-blue-50 text-blue-700"
                }`}
              >
                {event.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
              <div>
                <p className="text-sm text-gray-500">Event Date</p>
                <p className="font-medium mt-1">{event.date}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Event Location</p>
                <p className="font-medium mt-1">{event.location}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Guest Count</p>
                <p className="font-medium mt-1">{event.guests} Guests</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Package</p>
                <p className="font-medium mt-1">{event.package}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="font-bold text-[#12372a] mt-1">
                  ৳{event.amount.toLocaleString("en-BD")}
                </p>
              </div>
            </div>

            {/* Update Event Status */}
            <div className="border-t mt-6 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="font-medium text-gray-700">
                Update Event Progress
              </p>

              <select
                value={event.status}
                onChange={(e) => updateStatus(event.id, e.target.value)}
                disabled={event.status === "Completed"}
                className="border rounded-lg p-3 outline-none disabled:bg-gray-100"
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Preparation">Preparation</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {event.status === "Completed" && (
              <p className="text-sm text-green-700 bg-green-50 p-3 rounded-lg mt-4">
                Event completed. Customer can now proceed with payment.
              </p>
            )}
          </div>
        ))}

        {events.length === 0 && (
          <div className="bg-white border rounded-2xl p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              No Events Found
            </h2>
            <p className="text-gray-500 mt-2">
              Confirmed bookings will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
