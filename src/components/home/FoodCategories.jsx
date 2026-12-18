
const categories = [
  {
    name: "Biryani",
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500",
  },
  {
    name: "Chicken & Meat",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
  },
  {
    name: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
  },
  {
    name: "Desserts",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500",
  },
  {
    name: "Drinks",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500",
  },
  {
    name: "Snacks",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
  },
];

export default function FoodCategories() {
  return (
    <section className="bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="font-semibold text-orange-600">
            EXPLORE OUR MENU
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-950 md:text-4xl">
            Popular Food Categories
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Explore delicious food categories and create
            the perfect menu for your special event.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((item) => (
            <div
              key={item.name}
              className="group overflow-hidden rounded-2xl border border-green-900/10 bg-[#fffdf7] transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-36 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <h3 className="py-4 text-center font-bold text-green-950">
                {item.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
