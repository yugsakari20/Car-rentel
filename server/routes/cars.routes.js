const express = require("express");
const {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getOwnerCars,
  addReview,
} = require("../controllers/carsController");
const { authMiddleware, roleMiddleware } = require("../middleware/auth");

const router = express.Router();

// Public routes
router.get("/", getAllCars);
router.get("/:id", getCarById);

// Protected routes
router.post("/", authMiddleware, roleMiddleware("owner", "admin"), createCar);
router.put("/:id", authMiddleware, roleMiddleware("owner", "admin"), updateCar);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("owner", "admin"),
  deleteCar,
);
router.get(
  "/owner/my-cars",
  authMiddleware,
  roleMiddleware("owner", "admin"),
  getOwnerCars,
);
router.post("/:id/review", authMiddleware, addReview);

module.exports = router;
