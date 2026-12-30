
"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession, authClient } from "@/lib/auth-client";

import {
  getAdminBookings,
  getAdminBookingById,
  updateAdminBookingStatus,
  resolveAdminBookingIssue,
  updateAdminBookingFlag,
} from "@/lib/api";

export default function AdminBookingsPage() {
  const { data: session, isPending } = useSession();

  const [token, setToken] = useState("");
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Search and filters
  const [search, setSearch] = useState("");
  const [managerId, setManagerId] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [bookingStatus, setBookingStatus] = useState("");

  const [resolutionNote, setResolutionNote] = useState("");
  const [flagReason, setFlagReason] = useState("");

  // Better Auth JWT token
  useEffect(() => {
    const loadToken = async () => {
      try {
        const result = await authClient.token();
        setToken(result.data?.token || "");
      } catch (error) {
        console.error("Token Error:", error);
        setError("Authentication token could not be loaded.");
        setLoading(false);
      }
    };

    loadToken();
  }, []);

  // Load all bookings
  const loadBookings = useCallback(async () => {
    if (!token) return;

    try {
      setLoading(true);
      setError("");

      const data = await getAdminBookings(token, {
        search,
        managerId,
        eventDate,
        paymentStatus,
        bookingStatus,
      });

      setBookings(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [
    token,
    search,
    managerId,
    eventDate,
    paymentStatus,
    bookingStatus,
  ]);

  // Load bookings when filters change
  useEffect(() => {
    if (token) loadBookings();
  }, [token, loadBookings]);

  // Open booking details
  const handleViewDetails = async (id) => {
    try {
      setDetailsLoading(true);
      setError("");

      const booking = await getAdminBookingById(token, id);

      setSelectedBooking(booking);
      setResolutionNote(booking.resolutionNote || "");
      setFlagReason(booking.flagReason || "");
    } catch (error) {
      setError(error.message);
    } finally {
      setDetailsLoading(false);
    }
  };

  // Update booking status
  const handleStatusUpdate = async (id, status) => {
    const confirmed = window.confirm(
      `Are you sure you want to change booking status to ${status}?`
    );

    if (!confirmed) return;

    try {
      await updateAdminBookingStatus(token, id, status);

      setMessage("Booking status updated successfully.");

      if (selectedBooking?._id === id) {
        setSelectedBooking({
          ...selectedBooking,
          status,
        });
      }

      await loadBookings();
    } catch (error) {
      setError(error.message);
    }
  };

  // Resolve reported issue
  const handleResolveIssue = async (id) => {
    try {
      await resolveAdminBookingIssue(token, id, resolutionNote);

      setMessage("Booking issue resolved successfully.");

      setSelectedBooking({
        ...selectedBooking,
        issueStatus: "resolved",
        resolutionNote,
      });

      await loadBookings();
    } catch (error) {
      setError(error.message);
    }
  };

  // Flag or unflag suspicious booking
  const handleFlagBooking = async (id, flagged) => {
    if (flagged && !flagReason.trim()) {
      setError("Please write a reason for flagging this booking.");
      return;
    }

    try {
      await updateAdminBookingFlag(
        token,
        id,
        flagged,
        flagReason
      );

      setMessage(
        flagged
          ? "Booking flagged successfully."
          : "Booking flag removed successfully."
      );

      setSelectedBooking({
        ...selectedBooking,
        isFlagged: flagged,
        flagReason: flagged ? flagReason : "",
      });

      await loadBookings();
    } catch (error) {
      setError(error.message);
    }
  };

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setManagerId("");
    setEventDate("");
    setPaymentStatus("");
    setBookingStatus("");
  };

  // Summary counts
  const pendingCount = bookings.filter(
    (booking) =>
      booking.status === "pending" ||
      booking.status === "requested"
  ).length;

  const completedCount = bookings.filter(
    (booking) => booking.status === "completed"
  ).length;

  const unpaidCount = bookings.filter(
    (booking) => booking.paymentStatus === "unpaid"
  ).length;

  const issueCount = bookings.filter(
    (booking) =>
      booking.issueStatus === "reported" ||
      booking.issueStatus === "open"
  ).length;

  // Show authentication loading
  if (isPending || !token) {
    return (
      <div className="p-8 text-center">
        Loading admin bookings...
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">
            Manage All Bookings
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor and manage all catering bookings.
          </p>
        </div>

        <button
          onClick={loadBookings}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Refresh Bookings
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div className="rounded-lg bg-red-100 p-3 text-red-700">
          {error}
          <button
            onClick={() => setError("")}
            className="ml-3 font-bold"
          >
            ×
          </button>
        </div>
      )}

      {message && (
        <div className="rounded-lg bg-green-100 p-3 text-green-700">
          {message}
          <button
            onClick={() => setMessage("")}
            className="ml-3 font-bold"
          >
            ×
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        <SummaryCard
          title="Total Bookings"
          value={bookings.length}
          color="bg-blue-50"
        />

        <SummaryCard
          title="Pending"
          value={pendingCount}
          color="bg-yellow-50"
        />

        <SummaryCard
          title="Completed"
          value={completedCount}
          color="bg-green-50"
        />

        <SummaryCard
          title="Unpaid"
          value={unpaidCount}
          color="bg-red-50"
        />

      </div>

      {/* Filters */}
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">
          Search & Filter Bookings
        </h2>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">

          <input
            type="text"
            placeholder="Search customer name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="text"
            placeholder="Manager ID"
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="rounded-lg border p-3"
          />

          <select
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value)}
            className="rounded-lg border p-3"
          >
            <option value="">All Payments</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
            <option value="refunded">Refunded</option>
            <option value="failed">Failed</option>
          </select>

          <select
            value={bookingStatus}
            onChange={(e) => setBookingStatus(e.target.value)}
            className="rounded-lg border p-3"
          >
            <option value="">All Booking Status</option>
            <option value="pending">Pending</option>
            <option value="requested">Requested</option>
            <option value="confirmed">Confirmed</option>
            <option value="preparation">Preparation</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="rejected">Rejected</option>
          </select>

        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={resetFilters}
            className="rounded-lg border px-5 py-2 hover:bg-gray-100"
          >
            Reset Filters
          </button>

          <p className="text-sm text-gray-500">
            Showing {bookings.length} bookings
          </p>
        </div>
      </div>

      {/* Reported Issues */}
      <div className="rounded-xl border bg-orange-50 p-4">
        <h2 className="font-semibold text-orange-800">
          Reported Booking Issues
        </h2>

        <p className="mt-1 text-sm text-orange-700">
          {issueCount} unresolved reported issues found in the current results.
        </p>
      </div>

      {/* Booking Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">

        <div className="border-b p-4">
          <h2 className="text-lg font-semibold">
            All Platform Bookings
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center">
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No bookings found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Manager</th>
                  <th className="p-4">Event Date</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Payment</th>
                  <th className="p-4">Booking Status</th>
                  <th className="p-4">Issue / Fraud</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">

                {bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50">

                    <td className="p-4">
                      <p className="font-semibold">
                        {booking.customerName || "Unknown"}
                      </p>

                      <p className="text-xs text-gray-500">
                        {booking.customerEmail || "No email"}
                      </p>
                    </td>

                    <td className="p-4">
                      {booking.managerName ||
                        booking.managerId ||
                        "Not assigned"}
                    </td>

                    <td className="p-4">
                      {booking.eventDate || "N/A"}
                    </td>

                    <td className="p-4 font-medium">
                      ৳{booking.totalAmount ??
                        booking.finalAmount ??
                        booking.price ??
                        0}
                    </td>

                    <td className="p-4">
                      <StatusBadge
                        status={booking.paymentStatus || "unpaid"}
                      />
                    </td>

                    <td className="p-4">
                      <StatusBadge status={booking.status || "pending"} />
                    </td>

                    <td className="p-4">
                      {booking.isFlagged ? (
                        <span className="font-semibold text-red-600">
                          Fraud Flagged
                        </span>
                      ) : booking.issueStatus === "reported" ||
                        booking.issueStatus === "open" ? (
                        <span className="font-semibold text-orange-600">
                          Issue Reported
                        </span>
                      ) : (
                        <span className="text-gray-400">
                          Normal
                        </span>
                      )}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => handleViewDetails(booking._id)}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
                      >
                        View Details
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">

          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-5 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                Booking Details
              </h2>

              <button
                onClick={() => setSelectedBooking(null)}
                className="text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            {detailsLoading ? (
              <p>Loading details...</p>
            ) : (
              <div className="space-y-5">

                {/* Customer and Event Information */}
                <section className="grid gap-4 rounded-lg bg-gray-50 p-4 md:grid-cols-2">

                  <Detail
                    label="Customer Name"
                    value={selectedBooking.customerName}
                  />

                  <Detail
                    label="Customer Email"
                    value={selectedBooking.customerEmail}
                  />

                  <Detail
                    label="Phone"
                    value={selectedBooking.contactPhone}
                  />

                  <Detail
                    label="Event Type"
                    value={selectedBooking.eventType}
                  />

                  <Detail
                    label="Event Date"
                    value={selectedBooking.eventDate}
                  />

                  <Detail
                    label="Event Location"
                    value={selectedBooking.eventLocation}
                  />

                  <Detail
                    label="Guest Count"
                    value={selectedBooking.guestCount}
                  />

                  <Detail
                    label="Manager"
                    value={
                      selectedBooking.managerName ||
                      selectedBooking.managerId ||
                      "Not assigned"
                    }
                  />

                  <Detail
                    label="Booking ID"
                    value={selectedBooking._id}
                  />

                  <Detail
                    label="Package"
                    value={
                      selectedBooking.packageName ||
                      selectedBooking.packageId
                    }
                  />

                  <Detail
                    label="Total Amount"
                    value={`৳${
                      selectedBooking.totalAmount ??
                      selectedBooking.finalAmount ??
                      selectedBooking.price ??
                      0
                    }`}
                  />

                  <Detail
                    label="Payment Status"
                    value={selectedBooking.paymentStatus || "unpaid"}
                  />

                </section>

                {/* Special Requirements */}
                <section>
                  <h3 className="mb-2 font-semibold">
                    Special Requirements
                  </h3>

                  <p className="rounded-lg border p-3 text-sm">
                    {selectedBooking.specialRequirements ||
                      "No special requirements"}
                  </p>
                </section>

                {/* Booking Status */}
                <section className="space-y-3">
                  <h3 className="font-semibold">
                    Manage Booking Status
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {[
                      "pending",
                      "confirmed",
                      "preparation",
                      "in-progress",
                      "completed",
                      "cancelled",
                      "rejected",
                    ].map((status) => (
                      <button
                        key={status}
                        disabled={selectedBooking.status === status}
                        onClick={() =>
                          handleStatusUpdate(
                            selectedBooking._id,
                            status
                          )
                        }
                        className="rounded-lg border px-3 py-2 text-xs capitalize hover:bg-blue-50 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
                      >
                        {status}
                      </button>
                    ))}

                  </div>
                </section>

                {/* Issue Management */}
                <section className="space-y-3 rounded-lg border border-orange-200 p-4">

                  <h3 className="font-semibold">
                    Reported Booking Issue
                  </h3>

                  <p className="text-sm">
                    Issue Status:{" "}
                    <strong>
                      {selectedBooking.issueStatus || "No issue reported"}
                    </strong>
                  </p>

                  {selectedBooking.issueDescription && (
                    <p className="rounded bg-orange-50 p-3 text-sm">
                      {selectedBooking.issueDescription}
                    </p>
                  )}

                  {selectedBooking.issueStatus === "reported" ||
                  selectedBooking.issueStatus === "open" ? (
                    <>
                      <textarea
                        value={resolutionNote}
                        onChange={(e) =>
                          setResolutionNote(e.target.value)
                        }
                        placeholder="Write resolution note..."
                        className="w-full rounded-lg border p-3"
                        rows={3}
                      />

                      <button
                        onClick={() =>
                          handleResolveIssue(selectedBooking._id)
                        }
                        className="rounded-lg bg-green-600 px-4 py-2 text-white"
                      >
                        Resolve Issue
                      </button>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No unresolved issue available.
                    </p>
                  )}

                </section>

                {/* Fraud Management */}
                <section className="space-y-3 rounded-lg border border-red-200 p-4">

                  <h3 className="font-semibold">
                    Fraud / Inappropriate Activity
                  </h3>

                  <p className="text-sm">
                    Flag Status:{" "}
                    <strong>
                      {selectedBooking.isFlagged
                        ? "Flagged"
                        : "Not Flagged"}
                    </strong>
                  </p>

                  <textarea
                    value={flagReason}
                    onChange={(e) => setFlagReason(e.target.value)}
                    placeholder="Write reason for suspicious activity..."
                    className="w-full rounded-lg border p-3"
                    rows={3}
                  />

                  {selectedBooking.isFlagged ? (
                    <button
                      onClick={() =>
                        handleFlagBooking(selectedBooking._id, false)
                      }
                      className="rounded-lg bg-gray-700 px-4 py-2 text-white"
                    >
                      Remove Fraud Flag
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        handleFlagBooking(selectedBooking._id, true)
                      }
                      className="rounded-lg bg-red-600 px-4 py-2 text-white"
                    >
                      Flag Suspicious Booking
                    </button>
                  )}

                </section>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

// Summary Card
function SummaryCard({ title, value, color }) {
  return (
    <div className={`rounded-xl p-5 ${color}`}>
      <p className="text-sm text-gray-600">{title}</p>
      <h2 className="mt-2 text-2xl font-bold">{value}</h2>
    </div>
  );
}

// Status Badge
function StatusBadge({ status }) {
  const colors = {
    paid: "bg-green-100 text-green-700",
    unpaid: "bg-red-100 text-red-700",
    refunded: "bg-purple-100 text-purple-700",
    failed: "bg-red-100 text-red-700",
    pending: "bg-yellow-100 text-yellow-700",
    requested: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    preparation: "bg-indigo-100 text-indigo-700",
    "in-progress": "bg-cyan-100 text-cyan-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-gray-200 text-gray-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        colors[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}

// Booking Details Item
function Detail({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold">
        {value || "N/A"}
      </p>
    </div>
  );
}