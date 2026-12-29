
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

import {
  getAllUsers,
  updateUserRole,
} from "@/lib/api";

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // =====================================
  // 01. GET ALL REGISTERED USERS
  // =====================================
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      // Better Auth থেকে JWT token নেওয়া
      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      if (!token) {
        throw new Error("Authentication token পাওয়া যায়নি।");
      }

      // lib/api.js এর getAllUsers function
      const data = await getAllUsers(token);

      setCustomers(Array.isArray(data) ? data : []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Page load হলে customers fetch হবে
  useEffect(() => {
    fetchCustomers();
  }, []);

  // =====================================
  // 02. SEARCH CUSTOMER BY NAME OR EMAIL
  // =====================================
  const filteredCustomers = customers.filter((customer) => {
    const searchText = search.toLowerCase();

    return (
      customer.name?.toLowerCase().includes(searchText) ||
      customer.email?.toLowerCase().includes(searchText)
    );
  });

  // =====================================
  // 03. UPDATE CUSTOMER ROLE
  // =====================================
  const handleRoleChange = async (customerId, newRole) => {
    const confirmed = window.confirm(
      `Are you sure you want to change this user's role to ${newRole}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setUpdatingId(customerId);

      // Better Auth JWT token
      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      if (!token) {
        throw new Error("Authentication token পাওয়া যায়নি।");
      }

      // lib/api.js এর updateUserRole function
      await updateUserRole(customerId, newRole, token);

      // Updated role frontend state-এ দেখানো
      setCustomers((previousCustomers) =>
        previousCustomers.map((customer) =>
          (customer._id || customer.id) === customerId
            ? { ...customer, role: newRole }
            : customer
        )
      );

      // Selected customer update
      setSelectedCustomer((previousCustomer) =>
        previousCustomer &&
        (previousCustomer._id || previousCustomer.id) === customerId
          ? { ...previousCustomer, role: newRole }
          : previousCustomer
      );

      alert("User role updated successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // =====================================
  // 04. DATE FORMAT
  // =====================================
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =====================================
  // 05. ROLE BADGE COLOR
  // =====================================
  const getRoleBadge = (role) => {
    if (role === "admin") return "badge-error";
    if (role === "manager") return "badge-info";

    return "badge-success";
  };

  // =====================================
  // 06. PAGE UI
  // =====================================
  return (
    <div className="min-h-screen bg-base-200 p-4 md:p-8">

      {/* Page Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold">
            Customers Management
          </h1>

          <p className="mt-2 text-base-content/60">
            Manage all registered users and their roles.
          </p>
        </div>

        <button
          onClick={fetchCustomers}
          className="btn btn-outline btn-primary"
          disabled={loading}
        >
          Refresh Users
        </button>

      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Total Users
            </p>

            <h2 className="text-3xl font-bold">
              {customers.length}
            </h2>
          </div>
        </div>

        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Customers
            </p>

            <h2 className="text-3xl font-bold">
              {
                customers.filter(
                  (customer) => customer.role === "customer"
                ).length
              }
            </h2>
          </div>
        </div>

        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Managers
            </p>

            <h2 className="text-3xl font-bold">
              {
                customers.filter(
                  (customer) => customer.role === "manager"
                ).length
              }
            </h2>
          </div>
        </div>

      </div>

      {/* Customers Table */}
      <div className="card bg-base-100 shadow">

        <div className="card-body">

          <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">

            <div>
              <h2 className="text-xl font-bold">
                All Registered Users
              </h2>

              <p className="text-sm text-base-content/60">
                Total results: {filteredCustomers.length}
              </p>
            </div>

            {/* Search */}
            <input
              type="text"
              placeholder="Search by name or email..."
              className="input input-bordered w-full md:max-w-sm"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

          </div>

          {/* Loading */}
          {loading && (
            <div className="flex justify-center py-16">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="alert alert-error">
              <span>{error}</span>

              <button
                className="btn btn-sm"
                onClick={fetchCustomers}
              >
                Retry
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredCustomers.length === 0 && (
            <div className="py-16 text-center">
              <h3 className="text-lg font-semibold">
                No users found
              </h3>

              <p className="mt-2 text-sm text-base-content/60">
                Try searching with another name or email.
              </p>
            </div>
          )}

          {/* Table */}
          {!loading && !error && filteredCustomers.length > 0 && (
            <div className="overflow-x-auto">

              <table className="table table-zebra">

                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer, index) => {
                    const customerId =
                      customer._id || customer.id;

                    return (
                      <tr key={customerId}>

                        <td>{index + 1}</td>

                        <td className="font-semibold">
                          {customer.name || "Unknown"}
                        </td>

                        <td>{customer.email || "N/A"}</td>

                        <td>
                          <span
                            className={`badge ${getRoleBadge(customer.role)}`}
                          >
                            {customer.role || "customer"}
                          </span>
                        </td>

                        <td>
                          {formatDate(customer.createdAt)}
                        </td>

                        <td>
                          <div className="flex flex-wrap items-center gap-2">

                            {/* View Details */}
                            <button
                              className="btn btn-xs btn-outline"
                              onClick={() =>
                                setSelectedCustomer(customer)
                              }
                            >
                              View
                            </button>

                            {/* Change Role */}
                            <select
                              className="select select-bordered select-xs"
                              value={customer.role || "customer"}
                              disabled={updatingId === customerId}
                              onChange={(event) =>
                                handleRoleChange(
                                  customerId,
                                  event.target.value
                                )
                              }
                            >
                              <option value="customer">
                                Customer
                              </option>

                              <option value="manager">
                                Manager
                              </option>

                              <option value="admin">
                                Admin
                              </option>
                            </select>

                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>

              </table>

            </div>
          )}

        </div>
      </div>

      {/* =====================================
          07. CUSTOMER DETAILS MODAL
      ===================================== */}
      {selectedCustomer && (
        <div className="modal modal-open">

          <div className="modal-box">

            <h3 className="mb-6 text-2xl font-bold">
              Customer Information
            </h3>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-base-content/60">
                  Full Name
                </p>

                <p className="font-semibold">
                  {selectedCustomer.name || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  Email Address
                </p>

                <p className="font-semibold">
                  {selectedCustomer.email || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  Phone
                </p>

                <p className="font-semibold">
                  {selectedCustomer.phone || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  Role
                </p>

                <span
                  className={`badge ${getRoleBadge(selectedCustomer.role)}`}
                >
                  {selectedCustomer.role || "customer"}
                </span>
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  Joined Date
                </p>

                <p className="font-semibold">
                  {formatDate(selectedCustomer.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-sm text-base-content/60">
                  User ID
                </p>

                <p className="break-all text-sm">
                  {selectedCustomer._id ||
                    selectedCustomer.id ||
                    "N/A"}
                </p>
              </div>

            </div>

            <div className="modal-action">

              <button
                className="btn btn-primary"
                onClick={() => setSelectedCustomer(null)}
              >
                Close
              </button>

            </div>

          </div>

          {/* Modal Background */}
          <div
            className="modal-backdrop"
            onClick={() => setSelectedCustomer(null)}
          ></div>

        </div>
      )}

    </div>
  );
}
