import Link from "next/link";

const packages = [
  {
    name: "Wedding Package",
    price: "৳650",
    image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=700",
    items: "Biryani, Roast, Salad & Drinks",
  },
  {
    name: "Birthday Package",
    price: "৳450",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=700",
    items: "BBQ, Fried Rice, Chicken & Drinks",
  },
  {
    name: "Corporate Package",
    price: "৳550",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    items: "Rice, Chicken, Vegetables & Dessert",
  },
];

export default function PopularPackages() {
  return (
    <section className="bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="font-semibold text-orange-600">OUR PACKAGES</p>
          <h2 className="mt-2 text-3xl font-bold text-green-950 md:text-4xl">
            Popular Catering Packages
          </h2>
          <p className="mt-3 text-gray-500">
            Delicious menus for every special occasion.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <div key={item.name} className="overflow-hidden rounded-2xl border border-gray-100 bg-[#fffdf7] shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <img src={item.image} alt={item.name} className="h-52 w-full object-cover" />

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-green-950">{item.name}</h3>
                  <p className="font-bold text-orange-600">{item.price}<span className="text-xs text-gray-500"> / person</span></p>
                </div>

                <p className="mt-3 text-sm text-gray-600">{item.items}</p>

                <Link href="/packages" className="mt-5 inline-block font-semibold text-green-950 hover:text-orange-600">
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}