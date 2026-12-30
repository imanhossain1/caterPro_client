
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast";

import { authClient, useSession } from "@/lib/auth-client";
import { createManagerPackage } from "@/lib/api";

export default function AddPackagePage() {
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
    additionalInfo: "",
    status: "available",
  });

  const [menuItems, setMenuItems] = useState([
    {
      name: "",
      category: "",
      description: "",
    },
  ]);

  // Package input update
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Menu item input update
  const handleMenuChange = (index, field, value) => {
    const updatedMenu = [...menuItems];

    updatedMenu[index][field] = value;

    setMenuItems(updatedMenu);
  };

  // Add new menu item
  const addMenuItem = () => {
    setMenuItems([
      ...menuItems,
      {
        name: "",
        category: "",
        description: "",
      },
    ]);
  };

  // Remove menu item
  const removeMenuItem = (index) => {
    if (menuItems.length === 1) {
      toast.error("At least one menu item is required");
      return;
    }

    setMenuItems(menuItems.filter((item, i) => i !== index));
  };

  // Submit package
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!session?.user) {
      toast.error("Please login first");
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      !formData.pricePerPerson ||
      !formData.minGuests
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (
      Number(formData.pricePerPerson) <= 0 ||
      Number(formData.minGuests) <= 0
    ) {
      toast.error("Price and minimum guests must be greater than zero");
      return;
    }

    const validMenuItems = menuItems.filter(
      (item) => item.name.trim() && item.category.trim()
    );

    if (validMenuItems.length === 0) {
      toast.error("Add at least one valid menu item");
      return;
    }

    try {
      setLoading(true);

      // BetterAuth থেকে JWT token নেওয়া
      const tokenResponse = await authClient.token();
      const token = tokenResponse.data?.token;

      if (!token) {
        throw new Error("Authentication token not found");
      }

      // Backend-এ পাঠানোর package data
      const packageData = {
        ...formData,
        pricePerPerson: Number(formData.pricePerPerson),
        minGuests: Number(formData.minGuests),
        menuItems: validMenuItems,
      };

      await createManagerPackage(packageData, token);

      toast.success("Package created successfully!");

      // Package list page-এ ফিরে যাবে
      router.push("/dashboard/manager/packages");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Failed to create package");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">
      <Toaster position="top-right" />

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Add Catering Package
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create a new catering package for your customers.
          </p>
        </div>

        <Link
          href="/dashboard/manager/packages"
          className="btn btn-outline btn-sm"
        >
          Back to Packages
        </Link>
      </div>

      {/* Package Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-8"
      >
        {/* Basic Information */}
        <section className="space-y-4">
          <h2 className="border-b pb-3 text-lg font-semibold text-gray-800">
            Basic Information
          </h2>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Package Name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Wedding Premium Package"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description *
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your catering package..."
              className="textarea textarea-bordered w-full"
              rows="4"
              required
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="select select-bordered w-full"
                required
              >
                <option value="">Select Category</option>
                <option value="Wedding Catering">
                  Wedding Catering
                </option>
                <option value="Corporate Catering">
                  Corporate Catering
                </option>
                <option value="Birthday Catering">
                  Birthday Catering
                </option>
                <option value="Outdoor Catering">
                  Outdoor Catering
                </option>
                <option value="Family Event Catering">
                  Family Event Catering
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Package Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="input input-bordered w-full"
              />
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="space-y-4">
          <h2 className="border-b pb-3 text-lg font-semibold text-gray-800">
            Pricing Information
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Price Per Person (৳) *
              </label>

              <input
                type="number"
                name="pricePerPerson"
                min="1"
                value={formData.pricePerPerson}
                onChange={handleChange}
                placeholder="850"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Minimum Guests *
              </label>

              <input
                type="number"
                name="minGuests"
                min="1"
                value={formData.minGuests}
                onChange={handleChange}
                placeholder="100"
                className="input input-bordered w-full"
                required
              />
            </div>
          </div>
        </section>

        {/* Menu Items */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
            <h2 className="text-lg font-semibold text-gray-800">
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

          {menuItems.map((item, index) => (
            <div
              key={index}
              className="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium">
                  Menu Item {index + 1}
                </h3>

                <button
                  type="button"
                  onClick={() => removeMenuItem(index)}
                  className="btn btn-error btn-xs btn-outline"
                >
                  Remove
                </button>
              </div>

              <input
                type="text"
                value={item.name}
                onChange={(e) =>
                  handleMenuChange(index, "name", e.target.value)
                }
                placeholder="Food name"
                className="input input-bordered w-full"
              />

              <input
                type="text"
                value={item.category}
                onChange={(e) =>
                  handleMenuChange(index, "category", e.target.value)
                }
                placeholder="Food category (Main Course, Drinks...)"
                className="input input-bordered w-full"
              />

              <textarea
                value={item.description}
                onChange={(e) =>
                  handleMenuChange(index, "description", e.target.value)
                }
                placeholder="Food description"
                className="textarea textarea-bordered w-full"
                rows="2"
              />
            </div>
          ))}
        </section>

        {/* Additional Information */}
        <section className="space-y-4">
          <h2 className="border-b pb-3 text-lg font-semibold text-gray-800">
            Additional Information
          </h2>

          <textarea
            name="additionalInfo"
            value={formData.additionalInfo}
            onChange={handleChange}
            placeholder="Extra facilities, customization details..."
            className="textarea textarea-bordered w-full"
            rows="3"
          />

          <div>
            <label className="mb-2 block text-sm font-medium">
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
        </section>

        {/* Submit */}
        <div className="flex flex-wrap justify-end gap-3 border-t pt-5">
          <Link
            href="/dashboard/manager/packages"
            className="btn btn-ghost"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary min-w-36"
          >
            {loading ? "Creating..." : "Create Package"}
          </button>
        </div>
      </form>
    </div>
  );
}
