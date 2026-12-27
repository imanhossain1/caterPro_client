
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const sampleUsers = [
  { _id: "1", name: "Rahim Ahmed", role: "customer" },
  { _id: "2", name: "Karim Hasan", role: "manager" },
  { _id: "3", name: "Sadia Islam", role: "customer" },
  { _id: "4", name: "Nusrat Jahan", role: "manager" },
];

const samplePackages = [
  { _id: "1", name: "Wedding Premium" },
  { _id: "2", name: "Birthday Party" },
  { _id: "3", name: "Corporate Event" },
];

const sampleBookings = [
  {
    _id: "1",
    customerName: "Rahim Ahmed",
    customerEmail: "rahim@gmail.com",
    packageName: "Wedding Premium",
    eventDate: "2026-12-30",
    guestCount: 200,
    totalAmount: 170000,
    status: "Confirmed",
    createdAt: "2026-12-26",
  },
  {
    _id: "2",
    customerName: "Sadia Islam",
    customerEmail: "sadia@gmail.com",
    packageName: "Birthday Party",
    eventDate: "2027-01-05",
    guestCount: 50,
    totalAmount: 27500,
    status: "Pending",
    createdAt: "2026-12-25",
  },
  {
    _id: "3",
    customerName: "Nusrat Jahan",
    customerEmail: "nusrat@gmail.com",
    packageName: "Corporate Event",
    eventDate: "2027-01-10",
    guestCount: 100,
    totalAmount: 70000,
    status: "Completed",
    createdAt: "2026-12-24",
  },
  {
    _id: "4",
    customerName: "Tanvir Hasan",
    customerEmail: "tanvir@gmail.com",
    packageName: "Wedding Premium",
    eventDate: "2027-01-15",
    guestCount: 150,
    totalAmount: 127500,
    status: "In Progress",
    createdAt: "2026-12-23",
  },
];

export default function AdminDashboard() {
  const [users] = useState(sampleUsers);
  const [packages] = useState(samplePackages);
  const [bookings] = useState(sampleBookings);

  const customerCount = users.filter(
    (user) => user.role?.toLowerCase() === "customer"
  ).length;

  const managerCount = users.filter(
    (user) => user.role?.toLowerCase() === "manager"
  ).length;

  const pendingCount = bookings.filter(
    (booking) => booking.status?.toLowerCase() === "pending"
  ).length;

  const activeCount = bookings.filter((booking) =>
    ["confirmed", "preparation", "in progress"].includes(
      booking.status?.toLowerCase()
    )
  ).length;

  const completedCount = bookings.filter(
    (booking) => booking.status?.toLowerCase() === "completed"
  ).length;

  const totalRevenue = bookings
    .filter((booking) => booking.status?.toLowerCase() === "completed")
    .reduce((total, booking) => total + Number(booking.totalAmount || 0), 0);

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      )
      .slice(0, 5);
  }, [bookings]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    const formattedDate = new Date(date);

    if (Number.isNaN(formattedDate.getTime())) return "N/A";

    return formattedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatMoney = (amount) => {
    return `৳${Number(amount || 0).toLocaleString("en-BD")}`;
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
      case "requested":
        return "bg-amber-100 text-amber-700";

      case "confirmed":
        return "bg-blue-100 text-blue-700";

      case "preparation":
      case "in progress":
        return "bg-purple-100 text-purple-700";

      case "completed":
        return "bg-green-100 text-green-700";

      case "rejected":
      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const statistics = [
    {
      title: "Total Users",
      value: users.length,
      description: "All registered users",
      icon: "👥",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Customers",
      value: customerCount,
      description: "Registered customers",
      icon: "🧑",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Catering Managers",
      value: managerCount,
      description: "Registered managers",
      icon: "👨‍🍳",
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Total Packages",
      value: packages.length,
      description: "Available catering packages",
      icon: "🍽️",
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      description: "All event bookings",
      icon: "📋",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Pending Bookings",
      value: pendingCount,
      description: "Waiting for confirmation",
      icon: "⏳",
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Active Events",
      value: activeCount,
      description: "Ongoing catering events",
      icon: "🎉",
      color: "bg-pink-50 text-pink-600",
    },
    {
      title: "Completed Events",
      value: completedCount,
      description: "Successfully completed",
      icon: "✅",
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8faf7] p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Dashboard Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-green-700">
              CATERPRO ADMIN PANEL
            </p>

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Monitor users, packages, bookings and catering activities.
            </p>
          </div>

          <Link
            href="/dashboard/admin/users"
            className="inline-flex items-center justify-center rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Manage Users →
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {item.title}
                </p>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${item.color}`}>
                  {item.icon}
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-gray-900">
                {item.value}
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Revenue Card */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-green-800 to-green-600 p-6 text-white shadow-sm">
          <p className="text-sm font-medium text-green-100">
            Revenue from Completed Events
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            {formatMoney(totalRevenue)}
          </h2>

          <p className="mt-2 text-sm text-green-100">
            Based on completed bookings in the displayed data.
          </p>
        </div>

        {/* Recent Bookings */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Recent Catering Bookings
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Latest event booking activities.
              </p>
            </div>

            <Link
              href="/dashboard/admin/bookings"
              className="text-sm font-semibold text-green-700 hover:text-green-900"
            >
              View All Bookings →
            </Link>
          </div>

          {recentBookings.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mb-3 text-5xl">📋</div>

              <h3 className="font-semibold text-gray-800">
                No bookings found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                New catering bookings will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-4">#</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Package</th>
                    <th className="px-5 py-4">Event Date</th>
                    <th className="px-5 py-4">Guests</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {recentBookings.map((booking, index) => (
                    <tr
                      key={booking._id || index}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4 text-gray-500">
                        {index + 1}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {booking.customerName || "N/A"}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {booking.customerEmail || "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-700">
                        {booking.packageName || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(booking.eventDate)}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {booking.guestCount || 0}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {formatMoney(booking.totalAmount)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(booking.status)}`}
                        >
                          {booking.status || "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Admin Quick Links */}
        <div className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Quick Management
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Manage Users",
                description: "View customers and managers",
                icon: "👥",
                href: "/dashboard/admin/users",
              },
              {
                title: "Manage Packages",
                description: "Manage catering packages",
                icon: "🍽️",
                href: "/dashboard/admin/packages",
              },
              {
                title: "Manage Bookings",
                description: "Monitor customer events",
                icon: "📋",
                href: "/dashboard/admin/bookings",
              },
              {
                title: "Transactions",
                description: "View payment records",
                icon: "💳",
                href: "/dashboard/admin/payments",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
              >
                <div className="mb-4 text-3xl">{item.icon}</div>

                <h3 className="font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {item.description}
                </p>

                <p className="mt-4 text-sm font-semibold text-green-700">
                  Manage →
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Admin Note */}
        <div className="mt-8 rounded-2xl border border-green-100 bg-green-50 p-5">
          <h3 className="font-bold text-green-900">
            Admin Monitoring
          </h3>

          <p className="mt-2 text-sm leading-6 text-green-800">
            Admin can monitor registered customers, catering managers,
            packages, event bookings and payment activities from this
            dashboard. User and booking management will be connected
            with the backend.
          </p>
        </div>

      </div>
    </div>
  );
}
