import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#12372a] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Brand */}
        <div>
          <Link href="/" className="text-2xl font-extrabold">
            Cater<span className="text-orange-400">Pro.</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-green-100/70">
            Making your special moments delicious with fresh food,
            trusted catering and unforgettable experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-semibold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-green-100/70">
            <Link href="/" className="hover:text-orange-400">Home</Link>
            <Link href="/packages" className="hover:text-orange-400">Packages</Link>
            <Link href="/menu" className="hover:text-orange-400">Food Menu</Link>
            <Link href="/about" className="hover:text-orange-400">About Us</Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-4 font-semibold">Our Services</h3>
          <div className="flex flex-col gap-3 text-sm text-green-100/70">
            <p>Wedding Catering</p>
            <p>Birthday Parties</p>
            <p>Corporate Events</p>
            <p>Private Events</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-semibold">Contact Us</h3>
          <div className="space-y-3 text-sm text-green-100/70">
            <p>Bangladesh</p>
            <p>Phone: +880 1XXXXXXXXX</p>
            <p>Email: hello@caterpro.com</p>
            <Link href="/contact" className="inline-block text-orange-400 hover:text-orange-300">
              Get in Touch →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-center text-xs text-green-100/60 sm:flex-row sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} CaterPro. All rights reserved.</p>
          <p>Made with care for your special moments.</p>
        </div>
      </div>
    </footer>
  );
}