
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast, Toaster } from "react-hot-toast";

import { authClient, useSession } from "@/lib/auth-client";
import { createManagerPackage } from "@/lib/api";

export default function AddManagerPackagePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    image: "",
    pricePerPerson: "",
    minGuests: "",
    menuItems: [""],
    additionalInfo: "",
    status: "available",
  });

  // Form input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Menu item change
  const handleMenuChange = (index, value) => {
    const updatedMenu = [...formData.menuItems];
    updatedMenu[index] = value;

    setFormData((previous) => ({
      ...previous,
      menuItems: updatedMenu,
    }));
  };

  // Add menu item
  const addMenuItem = () => {
    setFormData((previous) => ({
      ...previous,
      menuItems: [...previous.menuItems, ""],
    }));
  };

  // Remove menu item
  const removeMenuItem = (index) => {
    setFormData((previous) => ({
      ...previous,
      menuItems: previous.menuItems.filter((_, i) => i !== index),
    }));
  };

  // Submit package
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!session?.user) {
      toast.error("Please login first");
      return;
    }

    if (Number(formData.pricePerPerson) <= 0) {
      toast.error("Enter a valid price");
      return;
    }

    if (Number(formData.minGuests) <= 0) {
      toast.error("Enter valid minimum guests");
      return;
    }

    setLoading(true);

    try {
      // BetterAuth JWT Token
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication token not found");
      }

      // Package data
      const packageData = {
        ...formData,
        pricePerPerson: Number(formData.pricePerPerson),
        minGuests: Number(formData.minGuests),
        menuItems: formData.menuItems
          .map((item) => item.trim())
          .filter(Boolean),
      };

      // Server API call
      await createManagerPackage(packageData, data.token);

      toast.success("Package created successfully!");

      // Go to manager packages page
      router.push("/dashboard/manager/packages");
    } catch (error) {
      console.error("Create Package Error:", error);
      toast.error(error.message || "Failed to create package");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="p-8 text-center">
        Please login to create a package.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200/50 p-4 md:p-8">
      <Toaster position="top-right" />

      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">
              Create Catering Package
            </h1>
            <p className="mt-1 text-sm text-base-content/60">
              Add a new catering package to your collection.
            </p>
          </div>

          <Link
            href="/dashboard/manager/packages"
            className="btn btn-outline btn-sm"
          >
            Back to Packages
          </Link>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="card border border-base-300 bg-base-100 shadow-sm"
        >
          <div className="card-body gap-5 p-5 md:p-8">
            {/* Package Name */}
            <div>
              <label className="label font-semibold">
                Package Name *
              </label>
              <input
                type="text"
                name="name"
                placeholder="Wedding Premium Package"
                className="input input-bordered w-full"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Category and Status */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label font-semibold">
                  Category *
                </label>
                <input
                  type="text"
                  name="category"
                  placeholder="Wedding"
                  className="input input-bordered w-full"
                  value={formData.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label font-semibold">
                  Package Status
                </label>
                <select
                  name="status"
                  className="select select-bordered w-full"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="available">Available</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="label font-semibold">
                Description *
              </label>
              <textarea
                name="description"
                placeholder="Describe your catering package..."
                className="textarea textarea-bordered min-h-28 w-full"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            {/* Image */}
            <div>
              <label className="label font-semibold">
                Package Image URL
              </label>
              <input
                type="url"
                name="image"
                placeholder="https://example.com/food.jpg"
                className="input input-bordered w-full"
                value={formData.image}
                onChange={handleChange}
              />
            </div>

            {/* Price and Guests */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label font-semibold">
                  Price Per Person (৳) *
                </label>
                <input
                  type="number"
                  name="pricePerPerson"
                  min="1"
                  placeholder="850"
                  className="input input-bordered w-full"
                  value={formData.pricePerPerson}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label font-semibold">
                  Minimum Guests *
                </label>
                <input
                  type="number"
                  name="minGuests"
                  min="1"
                  placeholder="50"
                  className="input input-bordered w-full"
                  value={formData.minGuests}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Menu Items */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="font-semibold">Menu Items</label>

                <button
                  type="button"
                  onClick={addMenuItem}
                  className="btn btn-outline btn-primary btn-xs"
                >
                  + Add Item
                </button>
              </div>

              <div className="space-y-2">
                {formData.menuItems.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      placeholder={`Menu item ${index + 1}`}
                      className="input input-bordered w-full"
                      value={item}
                      onChange={(e) =>
                        handleMenuChange(index, e.target.value)
                      }
                    />

                    <button
                      type="button"
                      onClick={() => removeMenuItem(index)}
                      disabled={formData.menuItems.length === 1}
                      className="btn btn-outline btn-error"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Information */}
            <div>
              <label className="label font-semibold">
                Additional Information
              </label>
              <textarea
                name="additionalInfo"
                placeholder="Extra details about this package..."
                className="textarea textarea-bordered w-full"
                value={formData.additionalInfo}
                onChange={handleChange}
              />
            </div>

            {/* Submit */}
            <div className="flex flex-col-reverse gap-3 border-t border-base-300 pt-5 sm:flex-row">
              <Link
                href="/dashboard/manager/packages"
                className="btn btn-outline flex-1"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary flex-1"
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm" />
                    Creating Package...
                  </>
                ) : (
                  "Create Package"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
