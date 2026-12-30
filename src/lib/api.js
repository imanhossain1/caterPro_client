
// ============================================
// CATERPRO - CENTRAL API
// ============================================

const serverConnectionApiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const adminBookingApiUrl =
  `${serverConnectionApiBaseUrl}/api/admin/bookings`;

// Common Authorization Header
const getAuthHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});

// ============================================
// 01. PUBLIC / SHARED APIs
// ============================================

// 01.1 Get All Packages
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

// 01.2 Get Single Package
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
// 02. CUSTOMER APIs
// ============================================

// 02.1 Create Booking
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
    throw new Error(result.message || "Failed to fetch bookings");
  }

  return result.data;
};

// 02.3 Cancel Booking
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
// 03. MANAGER APIs
// ============================================

// 03.1 Create Catering Package
export const createManagerPackage = async (packageData, token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/manager/packages`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(token),
      },
      body: JSON.stringify(packageData),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to create package");
  }

  return result.data;
};

// 03.2 Get All Manager Packages
export const getManagerPackages = async (token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/manager/packages`,
    {
      cache: "no-store",
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch packages");
  }

  return result.data;
};

// 03.3 Get Single Manager Package
export const getManagerPackageById = async (id, token) => {
  console.log('single id manager package apis ', id, token);

  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/manager/packages/${id}`,
    {
      cache: "no-store",
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();
  console.log('api js resuklt', result.data)

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch package");
  }

  return result.data;
};

// 03.4 Update Manager Package
export const updateManagerPackage = async (id, packageData, token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/manager/packages/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(token),
      },
      body: JSON.stringify(packageData),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update package");
  }

  return result.data;
};

// 03.5 Delete Manager Package
export const deleteManagerPackage = async (id, token) => {
  const response = await fetch(
    `${serverConnectionApiBaseUrl}/api/manager/packages/${id}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to delete package");
  }

  return result;
};

// 03.6 Get Manager Bookings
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

// 03.7 Update Booking Status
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
// 04. ADMIN APIs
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

// 04.2 Get Single Booking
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
    throw new Error(result.message || "Failed to fetch booking");
  }

  return result.data;
};

// 04.3 Get All Users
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

// 04.5 Get Admin Bookings with Search and Filters
export const getAdminBookings = async (token, filters = {}) => {
  const params = new URLSearchParams();

  if (filters.search) params.set("search", filters.search);
  if (filters.managerId) params.set("managerId", filters.managerId);
  if (filters.eventDate) params.set("eventDate", filters.eventDate);
  if (filters.paymentStatus) {
    params.set("paymentStatus", filters.paymentStatus);
  }
  if (filters.bookingStatus) {
    params.set("bookingStatus", filters.bookingStatus);
  }

  const response = await fetch(
    `${adminBookingApiUrl}?${params.toString()}`,
    {
      cache: "no-store",
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch admin bookings");
  }

  return result.data;
};

// 04.6 Get Admin Booking Details
export const getAdminBookingById = async (token, id) => {
  const response = await fetch(
    `${adminBookingApiUrl}/${id}`,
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

// 04.7 Update Admin Booking Status
export const updateAdminBookingStatus = async (token, id, status) => {
  const response = await fetch(
    `${adminBookingApiUrl}/${id}/status`,
    {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update status");
  }

  return result;
};

// 04.8 Resolve Booking Issue
export const resolveAdminBookingIssue = async (
  token,
  id,
  resolutionNote
) => {
  const response = await fetch(
    `${adminBookingApiUrl}/${id}/resolve-issue`,
    {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ resolutionNote }),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to resolve issue");
  }

  return result;
};

// 04.9 Flag or Unflag Booking
export const updateAdminBookingFlag = async (
  token,
  id,
  flagged,
  reason
) => {
  const response = await fetch(
    `${adminBookingApiUrl}/${id}/flag`,
    {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ flagged, reason }),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update booking flag");
  }

  return result;
};
