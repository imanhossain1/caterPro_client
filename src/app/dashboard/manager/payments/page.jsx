
"use client";

import { useState } from "react";

const payments = [
  {
    id: "PAY-1001",
    customer: "Rahim Ahmed",
    event: "Wedding Ceremony",
    package: "Wedding Premium Package",
    amount: 85000,
    date: "2026-12-15",
    method: "Stripe",
    status: "Paid",
  },
  {
    id: "PAY-1002",
    customer: "Karim Hasan",
    event: "Birthday Party",
    package: "Birthday Special Package",
    amount: 25000,
    date: "2026-12-16",
    method: "Stripe",
    status: "Paid",
  },
  {
    id: "PAY-1003",
    customer: "Nusrat Jahan",
    event: "Corporate Event",
    package: "Corporate Package",
    amount: 50000,
    date: "2026-12-17",
    method: "Stripe",
    status: "Pending",
  },
  {
    id: "PAY-1004",
    customer: "Sabbir Hossain",
    event: "Wedding Ceremony",
    package: "Wedding Premium Package",
    amount: 85000,
    date: "2026-12-18",
    method: "Stripe",
    status: "Paid",
  },
];

export default function ManagerPaymentsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.customer.toLowerCase().includes(search.toLowerCase()) ||
      payment.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || payment.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalRevenue = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((total, payment) => total + payment.amount, 0);

  const paidCount = payments.filter(
    (payment) => payment.status === "Paid"
  ).length;

  const pendingCount = payments.filter(
    (payment) => payment.status === "Pending"
  ).length;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Payments
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Track customer payments and transaction history.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-xl bg-white p-5 shadow-sm border">
          <p className="text-sm text-gray-500">Total Revenue</p>
          <h2 className="mt-2 text-2xl font-bold text-green-600">
            ৳{totalRevenue.toLocaleString("en-BD")}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm border">
          <p className="text-sm text-gray-500">Paid Payments</p>
          <h2 className="mt-2 text-2xl font-bold text-blue-600">
            {paidCount}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm border">
          <p className="text-sm text-gray-500">Pending Payments</p>
          <h2 className="mt-2 text-2xl font-bold text-orange-500">
            {pendingCount}
          </h2>
        </div>

      </div>

      {/* Payment History */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">

        <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Payment History
            </h2>
            <p className="text-sm text-gray-500">
              View all customer transactions.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
              type="text"
              placeholder="Search customer or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border px-4 py-2 text-sm outline-none focus:border-blue-500"
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border px-4 py-2 text-sm outline-none"
            >
              <option value="All">All Payments</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>

          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Payment ID</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Event</th>
                <th className="p-3">Package</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Date</th>
                <th className="p-3">Method</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y">

              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">

                  <td className="p-3 font-medium text-gray-800">
                    {payment.id}
                  </td>

                  <td className="p-3">
                    {payment.customer}
                  </td>

                  <td className="p-3">
                    {payment.event}
                  </td>

                  <td className="p-3">
                    {payment.package}
                  </td>

                  <td className="p-3 font-semibold">
                    ৳{payment.amount.toLocaleString("en-BD")}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {payment.date}
                  </td>

                  <td className="p-3">
                    {payment.method}
                  </td>

                  <td className="p-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        payment.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>

                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="p-8 text-center text-gray-500"
                  >
                    No payments found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}