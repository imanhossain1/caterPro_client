"use client";

import { useState } from "react";

export default function CreatePackagePage() {
  const [menuItems, setMenuItems] = useState([
    { name: "", description: "", category: "Main Course" },
  ]);

  const addMenuItem = () => {
    setMenuItems([
      ...menuItems,
      { name: "", description: "", category: "Main Course" },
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
        <p className="text-sm text-gray-500">Dashboard / Packages / Create</p>
        <h1 className="text-2xl font-bold text-[#12372a] mt-2">
          Create Catering Package
        </h1>
        <p className="text-gray-500 mt-2">
          Add your package details and included menu items.
        </p>
      </div>

      <form className="bg-white border rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block mb-2 font-medium">Package Name</label>
            <input
              type="text"
              placeholder="Enter package name"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Category</label>
            <select className="w-full border rounded-lg p-3">
              <option>Wedding</option>
              <option>Birthday</option>
              <option>Corporate</option>
              <option>Social Event</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Price Per Person (৳)
            </label>
            <input
              type="number"
              placeholder="Enter price"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Minimum Guest Count
            </label>
            <input
              type="number"
              placeholder="Minimum guests"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">Package Image URL</label>
            <input
              type="text"
              placeholder="Enter image URL"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">Description</label>
            <textarea
              rows="4"
              placeholder="Describe your catering package"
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

                {menuItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMenuItem(index)}
                    className="text-red-600 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>

              <input
                type="text"
                placeholder="Item name"
                value={item.name}
                onChange={(e) =>
                  updateMenuItem(index, "name", e.target.value)
                }
                className="w-full border rounded-lg p-3"
              />

              <textarea
                placeholder="Short description"
                value={item.description}
                onChange={(e) =>
                  updateMenuItem(index, "description", e.target.value)
                }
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

        <div className="flex justify-end">
          <button
            type="button"
            className="bg-[#12372a] text-white px-8 py-3 rounded-xl"
          >
            Create Package
          </button>
        </div>
      </form>
    </div>
  );
}