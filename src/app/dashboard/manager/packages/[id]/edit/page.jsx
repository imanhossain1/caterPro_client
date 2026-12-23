"use client";

import { useState } from "react";

export default function EditPackagePage() {
  const [menuItems, setMenuItems] = useState([
    { name: "Chicken Roast", category: "Main Course" },
    { name: "Beef Biryani", category: "Main Course" },
    { name: "Chocolate Cake", category: "Dessert" },
  ]);

  const addMenuItem = () => {
    setMenuItems([
      ...menuItems,
      { name: "", category: "Main Course" },
    ]);
  };

  const updateMenuItem = (index, field, value) => {
    const updatedItems = [...menuItems];
    updatedItems[index][field] = value;
    setMenuItems(updatedItems);
  };

  const removeMenuItem = (index) => {
    setMenuItems(menuItems.filter((item, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-gray-500">
          Dashboard / Packages / Edit
        </p>

        <h1 className="text-2xl font-bold text-[#12372a] mt-2">
          Edit Package
        </h1>

        <p className="text-gray-500 mt-2">
          Update your catering package information.
        </p>
      </div>

      <form className="bg-white border rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block font-medium mb-2">Package Name</label>
            <input
              type="text"
              defaultValue="Wedding Premium Package"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Category</label>
            <select
              defaultValue="Wedding"
              className="w-full border rounded-lg p-3"
            >
              <option>Wedding</option>
              <option>Birthday</option>
              <option>Corporate</option>
              <option>Social Event</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Price Per Person (৳)
            </label>
            <input
              type="number"
              defaultValue="850"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Minimum Guest Count
            </label>
            <input
              type="number"
              defaultValue="100"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-medium mb-2">
              Package Image URL
            </label>
            <input
              type="text"
              defaultValue="https://images.unsplash.com/photo-1511795409834-ef04bbd61622"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-medium mb-2">Description</label>
            <textarea
              rows="4"
              defaultValue="A premium catering package for weddings and special occasions."
              className="w-full border rounded-lg p-3"
            />
          </div>
        </div>

        {/* Menu Items */}
        <div className="border-t pt-6 space-y-5">
          <div className="flex justify-between items-center gap-3">
            <h2 className="text-xl font-bold text-[#12372a]">
              Included Menu Items
            </h2>

            <button
              type="button"
              onClick={addMenuItem}
              className="bg-green-50 text-green-700 px-4 py-2 rounded-lg"
            >
              + Add Item
            </button>
          </div>

          {menuItems.map((item, index) => (
            <div key={index} className="bg-gray-50 p-5 rounded-xl space-y-4">
              <div className="flex justify-between">
                <h3 className="font-semibold">Menu Item {index + 1}</h3>

                <button
                  type="button"
                  onClick={() => removeMenuItem(index)}
                  className="text-red-600 text-sm"
                >
                  Remove
                </button>
              </div>

              <input
                type="text"
                value={item.name}
                onChange={(e) =>
                  updateMenuItem(index, "name", e.target.value)
                }
                placeholder="Item name"
                className="w-full border rounded-lg p-3"
              />

              <select
                value={item.category}
                onChange={(e) =>
                  updateMenuItem(index, "category", e.target.value)
                }
                className="w-full border rounded-lg p-3"
              >
                <option>Main Course</option>
                <option>Appetizer</option>
                <option>Dessert</option>
                <option>Beverage</option>
              </select>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 border-t pt-5">
          <a
            href="/dashboard/manager/packages"
            className="border px-5 py-3 rounded-xl text-gray-600"
          >
            Cancel
          </a>

          <button
            type="button"
            className="bg-[#12372a] text-white px-7 py-3 rounded-xl"
          >
            Update Package
          </button>
        </div>
      </form>
    </div>
  );
}