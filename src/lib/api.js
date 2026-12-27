
const serverConnectionApiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Common Auth Headers
const getAuthHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});

// ========================================
// PACKAGE APIs
// ========================================

// সব Packages Fetch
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

// Single Package Fetch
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

// ========================================
// BOOKING APIs
// ========================================

// নতুন Booking তৈরি
export const createBooking = async (bookingData, token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(token),
      },
      body: JSON.stringify(bookingData),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Booking তৈরি করা যায়নি।");
  }

  return result.data;
};

// সব Bookings Fetch (Admin)
export const getAllBookings = async (token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings`,
    {
      cache: "no-store",
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch bookings");
  }

  return result.data;
};

// Customer-এর নিজের Bookings Fetch
export const getMyBookings = async (token) => {
  console.log('server jabe api js take  token=',token);
  
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings/my`,
    {
      cache: "no-store",
      headers: getAuthHeaders(token),
    }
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
      headers: getAuthHeaders(token),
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
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to cancel booking");
  }

  return result.data;
};
