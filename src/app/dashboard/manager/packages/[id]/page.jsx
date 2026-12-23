const packageData = {
  name: "Wedding Premium Package",
  category: "Wedding",
  price: 850,
  guests: 100,
  status: "Available",
  image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622",
  description:
    "A premium catering package for weddings and special occasions.",
  menuItems: [
    { name: "Chicken Roast", category: "Main Course" },
    { name: "Beef Biryani", category: "Main Course" },
    { name: "Fresh Salad", category: "Appetizer" },
    { name: "Chocolate Cake", category: "Dessert" },
    { name: "Fresh Juice", category: "Beverage" },
  ],
};

export default function PackageDetailsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-gray-500">
          Dashboard / Packages / Details
        </p>

        <h1 className="text-2xl font-bold text-[#12372a] mt-2">
          Package Details
        </h1>
      </div>

      <div className="bg-white rounded-2xl border overflow-hidden">
        <img
          src={packageData.image}
          alt={packageData.name}
          className="w-full h-64 object-cover"
        />

        <div className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
            <div>
              <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm">
                {packageData.category}
              </span>

              <h2 className="text-2xl font-bold text-[#12372a] mt-3">
                {packageData.name}
              </h2>

              <p className="text-gray-500 mt-2">
                {packageData.description}
              </p>
            </div>

            <span className="h-fit bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm">
              {packageData.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-gray-50 p-5 rounded-xl">
            <div>
              <p className="text-sm text-gray-500">Price Per Person</p>
              <h3 className="text-2xl font-bold text-[#12372a]">
                ৳{packageData.price}
              </h3>
            </div>

            <div>
              <p className="text-sm text-gray-500">Minimum Guest Count</p>
              <h3 className="text-2xl font-bold text-[#12372a]">
                {packageData.guests} Guests
              </h3>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#12372a] mb-4">
              Included Menu Items
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {packageData.menuItems.map((item, index) => (
                <div
                  key={index}
                  className="border rounded-xl p-4"
                >
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">
                    {item.category}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end border-t pt-5">
            <a
              href="/dashboard/manager/packages"
              className="border px-5 py-3 rounded-xl text-gray-600"
            >
              Back
            </a>

            <a
              href="/dashboard/manager/packages/1/edit"
              className="bg-[#12372a] text-white px-6 py-3 rounded-xl"
            >
              Edit Package
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}