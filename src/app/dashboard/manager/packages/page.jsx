
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast, Toaster } from "react-hot-toast";

import { authClient, useSession } from "@/lib/auth-client";
import {
  getManagerPackages,
  deleteManagerPackage,
} from "@/lib/api";

export default function ManagerPackagesPage() {
  const { data: session, isPending } = useSession();

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Delete modal state
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Manager packages load
  useEffect(() => {
    const loadPackages = async () => {
      if (isPending) return;

      if (!session?.user) {
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          throw new Error("Authentication token not found");
        }

        const result = await getManagerPackages(data.token);
        setPackages(Array.isArray(result) ? result : []);
      } catch (error) {
        toast.error(error.message || "Failed to load packages");
      } finally {
        setLoading(false);
      }
    };

    loadPackages();
  }, [session, isPending]);

  // Search and status filter
  const filteredPackages = packages.filter((item) => {
    const keyword = search.toLowerCase();

    const matchSearch =
      item.name?.toLowerCase().includes(keyword) ||
      item.category?.toLowerCase().includes(keyword);

    const matchStatus =
      statusFilter === "all" || item.status === statusFilter;

    return matchSearch && matchStatus;
  });

  // Open delete modal
  const openDeleteModal = (item) => {
    setSelectedPackage(item);
  };

  // Close delete modal
  const closeDeleteModal = () => {
    if (!deleting) setSelectedPackage(null);
  };

  // Confirm package delete
  const handleDeletePackage = async () => {
    if (!selectedPackage || deleting) return;

    setDeleting(true);

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication token not found");
      }

      await deleteManagerPackage(selectedPackage._id, data.token);

      setPackages((previous) =>
        previous.filter((item) => item._id !== selectedPackage._id)
      );

      toast.success("Package deleted successfully!");
      setSelectedPackage(null);
    } catch (error) {
      console.error("Delete Package Error:", error);
      toast.error(error.message || "Failed to delete package");
    } finally {
      setDeleting(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="p-8 text-center">
        Please login to access your packages.
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-7 bg-base-200/50 p-4 md:p-8">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">
            My Catering Packages
          </h1>
          <p className="mt-2 text-sm text-base-content/60">
            Manage and organize your catering packages.
          </p>
        </div>

        <Link
          href="/dashboard/manager/packages/add"
          className="btn btn-primary"
        >
          + Add New Package
        </Link>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body p-5">
            <p className="text-sm text-base-content/60">Total Packages</p>
            <h2 className="text-3xl font-bold">{packages.length}</h2>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body p-5">
            <p className="text-sm text-base-content/60">
              Available Packages
            </p>
            <h2 className="text-3xl font-bold text-success">
              {packages.filter((item) => item.status === "available").length}
            </h2>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body p-5">
            <p className="text-sm text-base-content/60">Draft Packages</p>
            <h2 className="text-3xl font-bold text-warning">
              {packages.filter((item) => item.status === "draft").length}
            </h2>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-4 p-4 md:flex-row md:items-center">
          <input
            type="text"
            placeholder="Search package name or category..."
            className="input input-bordered w-full md:flex-1"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="select select-bordered w-full md:w-52"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Packages</option>
            <option value="available">Available</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Package List */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">All Packages</h2>
          <span className="badge badge-neutral">
            {filteredPackages.length} Packages
          </span>
        </div>

        {filteredPackages.length === 0 ? (
          <div className="card border border-dashed border-base-300 bg-base-100">
            <div className="card-body items-center py-14 text-center">
              <div className="text-5xl">🍽️</div>
              <h3 className="text-xl font-bold">No Packages Found</h3>
              <p className="text-sm text-base-content/60">
                Try another search or create a new package.
              </p>
              <Link
                href="/dashboard/manager/packages/add"
                className="btn btn-primary mt-3"
              >
                Create New Package
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPackages.map((item) => (
              <div
                key={item._id}
                className="card overflow-hidden border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                {item.image ? (
                  <figure className="h-48">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </figure>
                ) : (
                  <div className="flex h-48 items-center justify-center bg-base-300 text-4xl">
                    🍽️
                  </div>
                )}

                <div className="card-body gap-3 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold">{item.name}</h3>
                    <span
                      className={`badge ${
                        item.status === "available"
                          ? "badge-success"
                          : "badge-warning"
                      }`}
                    >
                      {item.status || "draft"}
                    </span>
                  </div>

                  <p className="text-sm text-primary">{item.category}</p>

                  <p className="line-clamp-2 text-sm text-base-content/60">
                    {item.description}
                  </p>

                  {/* Price and Guests */}
                  <div className="grid grid-cols-2 gap-3 rounded-lg bg-base-200 p-3">
                    <div>
                      <p className="text-xs text-base-content/60">
                        Price / Person
                      </p>
                      <p className="text-lg font-bold text-primary">
                        ৳{item.pricePerPerson || item.price || 0}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-base-content/60">
                        Minimum Guests
                      </p>
                      <p className="text-lg font-bold">
                        {item.minGuests || 0}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-base-content/60">
                    Menu Items: {item.menuItems?.length || 0}
                  </p>

                  {/* Actions */}
                  <div className="mt-2 grid grid-cols-3 gap-2 border-t border-base-300 pt-4">
                    <Link
                      href={`/dashboard/manager/packages/${item._id}`}
                      className="btn btn-sm btn-outline btn-info"
                    >
                      View
                    </Link>

                    <Link
                      href={`/dashboard/manager/packages/edit/${item._id}`}
                      className="btn btn-sm btn-outline btn-warning"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => openDeleteModal(item)}
                      className="btn btn-sm btn-error"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-base-100 p-6 shadow-2xl">
            <div className="mb-4 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-error/10 text-3xl">
                🗑️
              </div>

              <h3 className="text-xl font-bold">Delete Package?</h3>

              <p className="mt-2 text-sm text-base-content/60">
                Are you sure you want to delete
                <span className="font-bold text-base-content">
                  {" "}{selectedPackage.name}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={closeDeleteModal}
                disabled={deleting}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>

              <button
                onClick={handleDeletePackage}
                disabled={deleting}
                className="btn btn-error flex-1"
              >
                {deleting ? (
                  <>
                    <span className="loading loading-spinner loading-xs" />
                    Deleting...
                  </>
                ) : (
                  "Delete Package"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
