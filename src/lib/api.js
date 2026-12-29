
// ============================================
// CATERPRO - CENTRAL API FILE
// ============================================

// Backend server-এর Base URL
const serverConnectionApiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// JWT token Authorization Header
const getAuthHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});

// ============================================
// 01. SHARED / PUBLIC APIs
// Access: Guest, Customer, Manager, Admin
// ============================================

// 01.1 Get All Catering Packages
export const getAllPackages = async () => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/packages`,
    { cache: "no-store" }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch packages");
  }

  return result.data;
};

// 01.2 Get Single Package Details
export const getPackageById = async (id) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/packages/${id}`,
    { cache: "no-store" }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch package");
  }

  return result.data;
};

// ============================================
// 02. CUSTOMER DASHBOARD APIs
// Role: Customer
// ============================================

// 02.1 Create New Booking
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
    throw new Error(result.message || "Failed to create booking");
  }

  return result.data;
};

// 02.2 Get My Bookings
export const getMyBookings = async (token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings/my`,
    {
      cache: "no-store",
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch my bookings");
  }

  return result.data;
};

// 02.3 Cancel My Booking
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

// ============================================
// 03. MANAGER DASHBOARD APIs
// Role: Manager
// ============================================

// 03.1 Get All Operational Bookings
export const getManagerBookings = async (token) => {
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

// 03.2 Update Booking Status
export const updateBookingStatusByManager = async (
  bookingId,
  status,
  token
) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings/${bookingId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(token),
      },
      body: JSON.stringify({ status }),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update booking status");
  }

  return result.data;
};

// ============================================
// 04. ADMIN DASHBOARD APIs
// Role: Admin
// ============================================

// 04.1 Get All Bookings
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

// 04.2 Get Single Booking Details
export const getBookingById = async (bookingId, token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/bookings/${bookingId}`,
    {
      cache: "no-store",
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch booking details");
  }

  return result.data;
};

// 04.3 Get All Registered Users
export const getAllUsers = async (token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/users`,
    {
      cache: "no-store",
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch users");
  }

  return result.data;
};

// 04.4 Update User Role
export const updateUserRole = async (userId, role, token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/users/${userId}/role`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(token),
      },
      body: JSON.stringify({ role }),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update user role");
  }

  return result.data;
};
