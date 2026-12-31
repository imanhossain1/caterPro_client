
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

import { useSession, authClient } from "@/lib/auth-client";
import { getPackageById, createBooking } from "@/lib/api";

// Booking Form Component
function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("packageId");

  const { data: session, isPending } = useSession();

  const [selectedPackage, setSelectedPackage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    eventType: "",
    eventDate: "",
    eventLocation: "",
    guestCount: "",
    phone: "",
    specialRequirements: "",
  });

  // Package ও Customer Information Load
  useEffect(() => {
    if (isPending) return;

    async function loadPackage() {
      try {
        if (!packageId) {
          throw new Error("Package ID পাওয়া যায়নি।");
        }

        const data = await getPackageById(packageId);
        setSelectedPackage(data);

        setFormData((prev) => ({
          ...prev,
          customerName: session?.user?.name || "",
          customerEmail: session?.user?.email || "",
        }));
      } catch (error) {
        toast.error(error.message || "Package load করা যায়নি।");
      } finally {
        setLoading(false);
      }
    }

    loadPackage();
  }, [packageId, session, isPending]);

  // Form Input Change
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Booking Submit
  async function handleSubmit(e) {
    e.preventDefault();

    if (!session?.user) {
      toast.error("Please login to submit a booking.");
      router.push("/sign-in");
      return;
    }

    if (
      !formData.eventType ||
      !formData.eventDate ||
      !formData.eventLocation.trim() ||
      !formData.guestCount ||
      !formData.phone.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const minimumGuests = selectedPackage.minimumGuests || 1;

    if (Number(formData.guestCount) < minimumGuests) {
      toast.error(`Minimum ${minimumGuests} guests required.`);
      return;
    }

    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Dhaka",
    });

    if (formData.eventDate <= today) {
      toast.error("Please select a future Event Date.");
      return;
    }

    if (selectedPackage.status !== "available") {
      toast.error("এই Package বর্তমানে Available নেই।");
      return;
    }

    try {
      setSubmitting(true);

      const tokenResult = await authClient.token();

      if (tokenResult.error || !tokenResult.data?.token) {
        throw new Error("আবার Login করে চেষ্টা করো।");
      }

      const bookingData = {
        packageId,
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        eventLocation: formData.eventLocation.trim(),
        guestCount: Number(formData.guestCount),
        contactPhone: formData.phone.trim(),
        specialRequirements: formData.specialRequirements.trim(),
      };

      await createBooking(bookingData, tokenResult.data.token);

      toast.success("Booking successfully submitted!");

      setTimeout(() => {
        router.push("/dashboard/customer/bookings");
      }, 1000);
    } catch (error) {
      console.error("Booking Error:", error);
      toast.error(error.message || "Booking তৈরি করা যায়নি।");
    } finally {
      setSubmitting(false);
    }
  }

  if (isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-orange-600">
        Loading your booking...
      </div>
    );
  }

  if (!selectedPackage) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-red-500">Package পাওয়া যায়নি।</p>

        <Link href="/packages" className="font-semibold text-orange-600">
          Back to Packages
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/packages"
          className="font-medium text-orange-600 hover:text-orange-800"
        >
          ← Back to Packages
        </Link>

        <div className="mb-8 mt-6">
          <p className="font-semibold uppercase tracking-widest text-orange-500">
            CaterPro Booking
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
            Make Your Event Special
          </h1>

          <p className="mt-2 text-gray-500">
            Complete the form and let us handle your catering.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-[0.8fr_1.5fr]">

          {/* Package Summary */}
          <aside className="h-fit rounded-2xl bg-gray-900 p-6 text-white shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
              Selected Package
            </p>

            <h2 className="mt-4 text-2xl font-bold">
              {selectedPackage.name}
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-300">
              {selectedPackage.description}
            </p>

            <div className="my-6 border-t border-gray-700" />

            <p className="text-sm text-gray-400">Package Price</p>

            <p className="mt-1 text-3xl font-extrabold text-orange-400">
              ৳{selectedPackage.price}
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Per person / package pricing as configured
            </p>

            <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm text-gray-300">
              <p>✓ Professional catering service</p>
              <p className="mt-2">✓ Custom event requirements</p>
              <p className="mt-2">✓ Payment after event completion</p>
            </div>
          </aside>

          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-orange-100 bg-white p-6 shadow-lg md:p-8"
          >
            <h2 className="text-xl font-bold text-gray-900">
              Event Information
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["customerName", "Customer Name", "text"],
                ["customerEmail", "Email Address", "email"],
                ["eventLocation", "Event Location", "text"],
                ["phone", "Phone Number", "tel"],
              ].map(([name, label, type]) => (
                <div key={name}>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {label}
                  </label>

                  <input
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    placeholder={label}
                    readOnly={name === "customerEmail"}
                    required={name !== "customerEmail"}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 read-only:bg-gray-100"
                  />
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Event Type
                </label>

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-gray-800 outline-none focus:border-orange-500"
                >
                  <option value="">Select Event</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Corporate Event">Corporate Event</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Event Date
                </label>

                <input
                  type="date"
                  name="eventDate"
                  min={new Date().toLocaleDateString("en-CA", {
                    timeZone: "Asia/Dhaka",
                  })}
                  value={formData.eventDate}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-gray-800 outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Number of Guests
              </label>

              <input
                type="number"
                name="guestCount"
                min={selectedPackage.minimumGuests || 1}
                value={formData.guestCount}
                onChange={handleChange}
                placeholder={`Minimum ${selectedPackage.minimumGuests || 1} guests`}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-gray-800 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Special Requirements
              </label>

              <textarea
                name="specialRequirements"
                value={formData.specialRequirements}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us about your special requirements..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-gray-800 outline-none focus:border-orange-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-orange-600 py-4 font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {submitting
                ? "Submitting Booking..."
                : "Confirm Your Booking →"}
            </button>

            <p className="text-center text-xs text-gray-400">
              You will pay after your catering event is completed.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}

// Main Booking Page with Suspense
export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-orange-600">
          Loading booking page...
        </div>
      }
    >
      <BookingForm />
    </Suspense>
  );
}
