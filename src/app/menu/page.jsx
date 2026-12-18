
const foods = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 250,
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
    description: "Delicious chicken biryani with aromatic rice and spices.",
  },
  {
    id: 2,
    name: "Chicken Roast",
    category: "Chicken",
    price: 180,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    description: "Juicy and flavorful chicken roast for special occasions.",
  },
  {
    id: 3,
    name: "Beef Tehari",
    category: "Beef",
    price: 280,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    description: "Traditional tehari prepared with delicious beef and rice.",
  },
  {
    id: 4,
    name: "Grilled Chicken",
    category: "Chicken",
    price: 220,
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600",
    description: "Freshly grilled chicken with delicious seasoning.",
  },
  {
    id: 5,
    name: "Fresh Salad",
    category: "Salad",
    price: 100,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    description: "Fresh vegetables prepared for a healthy meal.",
  },
  {
    id: 6,
    name: "Sweet Dessert",
    category: "Dessert",
    price: 120,
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    description: "A delicious sweet treat to complete your meal.",
  },
];

export default function MenuPage() {
  return (
    <section className="min-h-screen bg-[#fffdf7] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-12 text-center">
          <p className="font-semibold text-orange-600">
            TASTE THE DIFFERENCE
          </p>

          <h1 className="mt-2 text-3xl font-bold text-green-950 md:text-5xl">
            Explore Our Food Menu
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            Discover delicious food prepared with fresh
            ingredients for your special occasions.
          </p>
        </div>

        {/* Food Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {foods.map((food) => (
            <div
              key={food.id}
              className="overflow-hidden rounded-2xl border border-green-900/10 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={food.image}
                alt={food.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-600">
                  {food.category}
                </span>

                <h2 className="mt-4 text-xl font-bold text-green-950">
                  {food.name}
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {food.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">
                  <p className="text-2xl font-bold text-green-950">
                    ৳{food.price}
                  </p>

                  <span className="rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white">
                    Available
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
