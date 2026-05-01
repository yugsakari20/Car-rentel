const express = require("express");
const {
  createBooking,
  getUserBookings,
  getOwnerBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
  updatePaymentStatus,
} = require("../controllers/bookingsController");
const { authMiddleware, roleMiddleware } = require("../middleware/auth");

const router = express.Router();

// Protected routes
router.post("/", authMiddleware, createBooking);
router.get("/user/my-bookings", authMiddleware, getUserBookings);
router.get(
  "/owner/my-bookings",
  authMiddleware,
  roleMiddleware("owner", "admin"),
  getOwnerBookings,
);
router.get("/:id", authMiddleware, getBookingById);
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("owner", "admin"),
  updateBookingStatus,
);
router.put("/:id/cancel", authMiddleware, cancelBooking);
router.put("/:id/payment", authMiddleware, updatePaymentStatus);

module.exports = router;
