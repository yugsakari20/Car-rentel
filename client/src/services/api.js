import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Handle response errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

// ============ AUTH ENDPOINTS ============
export const authAPI = {
  register: (data) => apiClient.post("/auth/register", data),
  login: (data) => apiClient.post("/auth/login", data),
  getCurrentUser: () => apiClient.get("/auth/me"),
  logout: () => apiClient.post("/auth/logout"),
};

// ============ CARS ENDPOINTS ============
export const carsAPI = {
  getAllCars: (params) => apiClient.get("/cars", { params }),
  getCarById: (id) => apiClient.get(`/cars/${id}`),
  createCar: (data) => apiClient.post("/cars", data),
  updateCar: (id, data) => apiClient.put(`/cars/${id}`, data),
  deleteCar: (id) => apiClient.delete(`/cars/${id}`),
  getOwnerCars: () => apiClient.get("/cars/owner/my-cars"),
  addReview: (carId, data) => apiClient.post(`/cars/${carId}/review`, data),
};

// ============ BOOKINGS ENDPOINTS ============
export const bookingsAPI = {
  createBooking: (data) => apiClient.post("/bookings", data),
  getUserBookings: () => apiClient.get("/bookings/user/my-bookings"),
  getOwnerBookings: () => apiClient.get("/bookings/owner/my-bookings"),
  getBookingById: (id) => apiClient.get(`/bookings/${id}`),
  updateBookingStatus: (id, data) =>
    apiClient.put(`/bookings/${id}/status`, data),
  cancelBooking: (id) => apiClient.put(`/bookings/${id}/cancel`),
  updatePaymentStatus: (id, data) =>
    apiClient.put(`/bookings/${id}/payment`, data),
};

// ============ USERS ENDPOINTS ============
export const usersAPI = {
  getUserProfile: () => apiClient.get("/users/profile"),
  updateUserProfile: (data) => apiClient.put("/users/profile", data),
  changePassword: (data) => apiClient.post("/users/change-password", data),
  getAllUsers: () => apiClient.get("/users"),
  getUserById: (id) => apiClient.get(`/users/${id}`),
  deleteUser: (id) => apiClient.delete(`/users/${id}`),
};

export default apiClient;
