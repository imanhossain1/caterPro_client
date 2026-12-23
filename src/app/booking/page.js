
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { getPackageById, createBooking } from "@/lib/api";

export default function BookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const packageId = searchParams.get("packageId");
  const { data: session, isPending } = useSession();

  const [selectedPackage, setSelectedPackage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Form-এর সব তথ্য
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

  // Package এবং Customer Information Load
  useEffect(() => {
    async function loadData() {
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
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (!isPending) {
      loadData();
    }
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
    setError("");

    if (!session?.user) {
      router.push("/login");
      return;
    }

    // Required Field Validation
    if (
      !formData.eventType ||
      !formData.eventDate ||
      !formData.eventLocation.trim() ||
      !formData.guestCount ||
      !formData.phone.trim()
    ) {
      setError("সব প্রয়োজনীয় তথ্য পূরণ করো।");
      return;
    }

    // বাংলাদেশ সময় অনুযায়ী Date Check
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Dhaka",
    });

    if (formData.eventDate <= today) {
      setError("ভবিষ্যতের একটি Event Date নির্বাচন করো।");
      return;
    }

    if (selectedPackage?.status !== "available") {
      setError("এই Package বর্তমানে Available নেই।");
      return;
    }

    // Backend-এ পাঠানোর Data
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

    // Console-এ সম্পূর্ণ তথ্য
    console.log("========== BOOKING FORM DATA ==========");
    console.log("Customer:", session.user);
    console.log("Form Values:", formData);
    console.log("Booking API Data:", bookingData);

    try {
      setSubmitting(true);

      const result = await createBooking(bookingData);

      console.log("========== BOOKING SUCCESS ==========");
      console.log("Booking API Result:", result);

      // Booking ID বের করা
      const bookingId =
        result?.booking?._id ||
        result?.booking?.id ||
        result?._id ||
        result?.id;

      // Booking Details Page-এ পাঠানো
      if (bookingId) {
        router.push(`/dashboard/customer/bookings/${bookingId}`);
      } else {
        router.push("/dashboard/customer/bookings");
      }
    } catch (err) {
      console.error("========== BOOKING ERROR ==========");
      console.error("Error Message:", err.message);

      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (isPending || loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (!selectedPackage) {
    return (
      <div className="p-10 text-center text-red-600">
        {error || "Package পাওয়া যায়নি।"}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">

        <Link href="/packages" className="text-orange-600">
          ← Back to Packages
        </Link>

        <h1 className="my-5 text-3xl font-bold">
          Book Your Catering Service
        </h1>

        {/* Selected Package */}
        <div className="mb-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            {selectedPackage.name}
          </h2>

          <p className="mt-2 text-2xl font-bold text-orange-600">
            ৳{selectedPackage.price}
          </p>

          <p className="text-gray-500">
            {selectedPackage.description}
          </p>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl bg-white p-6 shadow"
        >
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-red-600">
              {error}
            </p>
          )}

          <input
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            placeholder="Customer Name"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            name="customerEmail"
            type="email"
            value={formData.customerEmail}
            readOnly
            className="w-full rounded-lg border bg-gray-100 p-3"
          />

          <select
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          >
            <option value="">Select Event Type</option>
            <option value="Wedding">Wedding</option>
            <option value="Birthday">Birthday</option>
            <option value="Corporate Event">Corporate Event</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="date"
            name="eventDate"
            value={formData.eventDate}
            min={new Date().toLocaleDateString("en-CA", {
              timeZone: "Asia/Dhaka",
            })}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            name="eventLocation"
            value={formData.eventLocation}
            onChange={handleChange}
            placeholder="Event Location"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="number"
            name="guestCount"
            value={formData.guestCount}
            onChange={handleChange}
            placeholder="Number of Guests"
            min={selectedPackage.minimumGuests || 1}
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            required
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="specialRequirements"
            value={formData.specialRequirements}
            onChange={handleChange}
            placeholder="Special Requirements"
            rows="4"
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-orange-600 py-3 font-semibold text-white hover:bg-orange-700 disabled:bg-gray-400"
          >
            {submitting ? "Submitting..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}
