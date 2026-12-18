
import Link from "next/link";

const packages = [
  {
    id: 1,
    name: "Wedding Package",
    description: "Make your wedding celebration special with delicious food.",
    price: 650,
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=900",
    menu: ["Chicken Biryani", "Chicken Roast", "Salad", "Dessert"],
  },
  {
    id: 2,
    name: "Birthday Package",
    description: "Perfect food arrangements for birthday celebrations.",
    price: 450,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900",
    menu: ["Fried Rice", "Chicken Fry", "Drinks", "Cake"],
  },
  {
    id: 3,
    name: "Corporate Package",
    description: "Professional catering for meetings and office events.",
    price: 550,
    image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=900",
    menu: ["Polao", "Chicken Curry", "Vegetables", "Drinks"],
  },
  {
    id: 4,
    name: "Family Party Package",
    description: "Enjoy special moments with delicious family meals.",
    price: 500,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
    menu: ["Beef Tehari", "Chicken Roast", "Salad", "Dessert"],
  },
  {
    id: 5,
    name: "Premium Buffet",
    description: "A premium buffet experience for your special guests.",
    price: 800,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900",
    menu: ["Biryani", "BBQ Chicken", "Drinks", "Desserts"],
  },
  {
    id: 6,
    name: "Small Event Package",
    description: "Affordable catering for small family gatherings.",
    price: 350,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    menu: ["Fried Rice", "Chicken Fry", "Salad", "Drinks"],
  },
];

export default async function PackageDetailsPage({ params }) {
  const { id } = await params;

  const selectedPackage = packages.find(
    (item) => item.id === Number(id)
  );

  if (!selectedPackage) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#fffdf7] px-5">
        <h1 className="text-3xl font-bold text-green-950">
          Package Not Found
        </h1>

        <Link
          href="/packages"
          className="mt-5 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white"
        >
          Back to Packages
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#fffdf7] px-5 py-16">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/packages"
          className="font-semibold text-orange-600 hover:underline"
        >
          ← Back to Packages
        </Link>

        <div className="mt-8 grid items-center gap-10 md:grid-cols-2">

          <img
            src={selectedPackage.image}
            alt={selectedPackage.name}
            className="h-80 w-full rounded-2xl object-cover md:h-[450px]"
          />

          <div>
            <p className="font-semibold text-orange-600">
              CATERPRO PACKAGE DETAILS
            </p>

            <h1 className="mt-3 text-3xl font-bold text-green-950 md:text-4xl">
              {selectedPackage.name}
            </h1>

            <p className="mt-4 leading-7 text-gray-600">
              {selectedPackage.description}
            </p>

            <div className="mt-6 rounded-2xl bg-green-50 p-5">
              <p className="text-sm text-gray-500">
                Starting Price Per Person
              </p>

              <p className="mt-1 text-3xl font-bold text-green-950">
                ৳{selectedPackage.price}
              </p>
            </div>

            <div className="mt-7">
              <h2 className="text-xl font-bold text-green-950">
                Included Food Menu
              </h2>

              <ul className="mt-4 space-y-3">
                {selectedPackage.menu.map((food) => (
                  <li key={food} className="text-gray-600">
                    <span className="mr-2 text-orange-500">✓</span>
                    {food}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-block rounded-xl bg-orange-500 px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Book This Package
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
