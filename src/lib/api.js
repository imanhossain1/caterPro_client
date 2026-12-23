
const serverConnectionApiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// সব Catering Packages Fetch
export const getAllPackages = async () => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/packages`
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch packages");
  }

  return result.data;
};

// Single Package Fetch by ID
export const getPackageById = async (id) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/packages/${id}`
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch package");
  }

  return result.data;
};



// Booking তৈরি করার API
export async function createBooking(bookingData) {
  const url = `${serverConnectionApiBaseUrl}/api/bookings`;

  console.log("Booking API URL:", url);
  console.log("Booking Data:", bookingData);

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  const result = await response.json();

  console.log("Booking API Response:", result);

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Booking তৈরি করা যায়নি।"
    );
  }

  return result.data;
}

// সব Customer-এর Booking Fetch (Admin ব্যবহারের জন্য)
export const getAllBookings = async () => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings`,
    { cache: "no-store" }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch bookings");
  }

  return result.data;
};

// নির্দিষ্ট Customer-এর Booking Fetch
export const getMyBookings = async (email) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings/my?email=${encodeURIComponent(email)}`,
    { cache: "no-store" }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch your bookings");
  }

  return result.data;
};

// Single Booking Details
export const getBookingById = async (bookingId, token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings/${bookingId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to load booking");
  }

  return result.data;
};

// Cancel Pending Booking
export const cancelBooking = async (bookingId, token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings/${bookingId}/cancel`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to cancel booking");
  }

  return result.data;
};