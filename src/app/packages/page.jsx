import Link from "next/link";

const packages = [
    {
        id: 1,
        name: "Wedding Package",
        description: "Make your wedding celebration special with delicious food.",
        price: 650,
        image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600",
        menu: ["Chicken Biryani", "Chicken Roast", "Salad", "Dessert"],
    },
    {
        id: 2,
        name: "Birthday Package",
        description: "Perfect food arrangements for birthday celebrations.",
        price: 450,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600",
        menu: ["Fried Rice", "Chicken Fry", "Drinks", "Cake"],
    },
    {
        id: 3,
        name: "Corporate Package",
        description: "Professional catering for meetings and office events.",
        price: 550,
        image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=600",
        menu: ["Polao", "Chicken Curry", "Vegetables", "Drinks"],
    },
    {
        id: 4,
        name: "Family Party Package",
        description: "Enjoy special moments with delicious family meals.",
        price: 500,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
        menu: ["Beef Tehari", "Chicken Roast", "Salad", "Dessert"],
    },
    {
        id: 5,
        name: "Premium Buffet",
        description: "A premium buffet experience for your special guests.",
        price: 800,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        menu: ["Biryani", "BBQ Chicken", "Drinks", "Desserts"],
    },
    {
        id: 6,
        name: "Small Event Package",
        description: "Affordable catering for small family gatherings.",
        price: 350,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
        menu: ["Fried Rice", "Chicken Fry", "Salad", "Drinks"],
    },
];

export default function PackagesPage() {
    return (
        <section className="min-h-screen bg-[#fffdf7] px-5 py-16 md:py-20">
            <div className="mx-auto max-w-7xl">
                {/* Page Heading */}
                <div className="mb-12 text-center">
                    <p className="font-semibold text-orange-600">OUR CATERING PACKAGES</p>

                    <h1 className="mt-2 text-3xl font-bold text-green-950 md:text-5xl">Choose Your Perfect Package</h1>

                    <p className="mx-auto mt-4 max-w-xl text-gray-500">
                        Delicious food and professional catering for weddings, birthdays and every special occasion.
                    </p>
                </div>

                {/* Package Cards */}
                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {packages.map((item) => (
                        <div
                            key={item.id}
                            className="overflow-hidden rounded-2xl border border-green-900/10 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            <img src={item.image} alt={item.name} className="h-56 w-full object-cover" />

                            <div className="p-6">
                                <h2 className="text-xl font-bold text-green-950">{item.name}</h2>

                                <p className="mt-3 text-sm leading-6 text-gray-500">{item.description}</p>

                                <div className="mt-5">
                                    <h3 className="font-semibold text-green-950">Included Menu</h3>

                                    <ul className="mt-3 space-y-2">
                                        {item.menu.map((food) => (
                                            <li key={food} className="flex items-center gap-2 text-sm text-gray-600">
                                                <span className="text-orange-500">✓</span>
                                                {food}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                                    <div>
                                        <p className="text-sm text-gray-500">Starting from</p>

                                        <p className="text-2xl font-bold text-green-950">
                                            ৳{item.price}
                                            <span className="text-sm font-normal text-gray-500">/person</span>
                                        </p>
                                    </div>

                                    <Link
                                        href={`/packages/${item.id}`}
                                        className="rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
