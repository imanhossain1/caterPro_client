
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast";

import { authClient, useSession } from "@/lib/auth-client";
import {
  getManagerPackageById,
  updateManagerPackage,
} from "@/lib/api";

export default function EditManagerPackagePage() {
  const { id } = useParams();
  const router = useRouter();

  const { data: session, isPending } = useSession();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Package Form State
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    image: "",
    pricePerPerson: "",
    minGuests: "",
    additionalInfo: "",
    status: "available",
  });

  // Embedded Menu Items
  const [menuItems, setMenuItems] = useState([]);

  // Input Change
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Load Existing Package
  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      setLoading(false);
      return;
    }

    const loadPackage = async () => {
      try {
        setLoading(true);

        // BetterAuth থেকে JWT Token নেওয়া
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          throw new Error("Authentication token not found");
        }

        // Existing Package Details Load
        const packageData = await getManagerPackageById(
          id,
          data.token
        );

        setFormData({
          name: packageData.name || "",
          description: packageData.description || "",
          category: packageData.category || "",
          image: packageData.image || "",
          pricePerPerson: packageData.pricePerPerson ?? "",
          minGuests: packageData.minGuests ?? "",
          additionalInfo: packageData.additionalInfo || "",
          status: packageData.status || "available",
        });

        setMenuItems(
          (packageData.menuItems || []).map((item) => ({
            name: item.name || item.title || "",
            category: item.category || "",
            description: item.description || "",
          }))
        );

      } catch (error) {
        console.error("Load Package Error:", error);
        toast.error(error.message || "Failed to load package");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadPackage();
    }
  }, [id, session, isPending]);

  // Add Menu Item
  const addMenuItem = () => {
    setMenuItems((previous) => [
      ...previous,
      {
        name: "",
        category: "",
        description: "",
      },
    ]);
  };

  // Update Menu Item
  const handleMenuChange = (index, field, value) => {
    setMenuItems((previous) =>
      previous.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  // Remove Menu Item
  const removeMenuItem = (index) => {
    setMenuItems((previous) =>
      previous.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  // Update Package
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);

      // BetterAuth থেকে JWT Token নেওয়া
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication token not found");
      }

      // Backend-এ পাঠানোর জন্য Package Data
      const updatedPackageData = {
        ...formData,
        pricePerPerson: Number(formData.pricePerPerson),
        minGuests: Number(formData.minGuests),
        menuItems: menuItems.filter(
          (item) => item.name.trim() !== ""
        ),
      };

      // Update API Call
      await updateManagerPackage(
        id,
        updatedPackageData,
        data.token
      );

      toast.success("Package updated successfully!");

      // Details Page-এ ফিরে যাবে
      router.push(`/dashboard/manager/packages/${id}`);

    } catch (error) {
      console.error("Update Package Error:", error);
      toast.error(error.message || "Failed to update package");
    } finally {
      setSaving(false);
    }
  };

  // Loading State
  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gap-3">
        <span className="loading loading-spinner loading-lg"></span>
        <p>Loading package information...</p>
      </div>
    );
  }

  // Authentication Check
  if (!session?.user) {
    return (
      <div className="p-6 text-center">
        <p>Please login as a manager to edit packages.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h1 className="text-2xl font-bold">
            Edit Catering Package
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Update your catering package information.
          </p>
        </div>

        <Link
          href={`/dashboard/manager/packages/${id}`}
          className="btn btn-outline btn-sm"
        >
          Back to Details
        </Link>
      </div>

      {/* Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-base-100 border rounded-xl shadow-sm p-5 md:p-7 space-y-6"
      >
        {/* Basic Information */}
        <div>
          <h2 className="text-lg font-bold mb-4">
            Package Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Package Name */}
            <div>
              <label className="label font-semibold">
                Package Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="label font-semibold">
                Category *
              </label>

              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Price */}
            <div>
              <label className="label font-semibold">
                Price Per Person (৳) *
              </label>

              <input
                type="number"
                name="pricePerPerson"
                value={formData.pricePerPerson}
                onChange={handleChange}
                min="1"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Minimum Guests */}
            <div>
              <label className="label font-semibold">
                Minimum Guests *
              </label>

              <input
                type="number"
                name="minGuests"
                value={formData.minGuests}
                onChange={handleChange}
                min="1"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Image URL */}
            <div className="md:col-span-2">
              <label className="label font-semibold">
                Package Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="label font-semibold">
                Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="textarea textarea-bordered w-full"
                rows="4"
                required
              />
            </div>

            {/* Additional Info */}
            <div className="md:col-span-2">
              <label className="label font-semibold">
                Additional Information
              </label>

              <textarea
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                className="textarea textarea-bordered w-full"
                rows="3"
              />
            </div>

            {/* Status */}
            <div>
              <label className="label font-semibold">
                Package Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="select select-bordered w-full"
              >
                <option value="available">Available</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        {/* Menu Items */}
        <div>
          <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
            <h2 className="text-lg font-bold">
              Package Menu Items
            </h2>

            <button
              type="button"
              onClick={addMenuItem}
              className="btn btn-outline btn-sm"
            >
              + Add Menu Item
            </button>
          </div>

          {menuItems.length === 0 && (
            <p className="text-gray-500 text-sm">
              No menu items added yet.
            </p>
          )}

          <div className="space-y-4">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 space-y-3"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold">
                    Menu Item {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() => removeMenuItem(index)}
                    className="btn btn-error btn-xs"
                  >
                    Remove
                  </button>
                </div>

                <input
                  type="text"
                  value={item.name}
                  onChange={(event) =>
                    handleMenuChange(
                      index,
                      "name",
                      event.target.value
                    )
                  }
                  placeholder="Menu item name"
                  className="input input-bordered w-full"
                />

                <input
                  type="text"
                  value={item.category}
                  onChange={(event) =>
                    handleMenuChange(
                      index,
                      "category",
                      event.target.value
                    )
                  }
                  placeholder="Menu category"
                  className="input input-bordered w-full"
                />

                <textarea
                  value={item.description}
                  onChange={(event) =>
                    handleMenuChange(
                      index,
                      "description",
                      event.target.value
                    )
                  }
                  placeholder="Menu item description"
                  className="textarea textarea-bordered w-full"
                  rows="2"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="divider"></div>

        {/* Actions */}
        <div className="flex flex-wrap justify-end gap-3">

          <Link
            href={`/dashboard/manager/packages/${id}`}
            className="btn btn-outline"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary"
          >
            {saving ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Updating...
              </>
            ) : (
              "Update Package"
            )}
          </button>

        </div>
      </form>
    </div>
  );
}
