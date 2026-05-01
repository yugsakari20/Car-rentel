const Car = require("../models/Car");
const Booking = require("../models/Booking");

// Get all cars with filters
exports.getAllCars = async (req, res) => {
  try {
    const { page = 1, limit = 10, brand, transmission, fuelType } = req.query;

    let query = { isAvailable: true };

    if (brand) query.brand = brand;
    if (transmission) query.transmission = transmission;
    if (fuelType) query.fuelType = fuelType;

    const skip = (page - 1) * limit;

    const cars = await Car.find(query)
      .populate("owner", "name email phone")
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Car.countDocuments(query);

    res.status(200).json({
      success: true,
      count: cars.length,
      total,
      pages: Math.ceil(total / limit),
      cars,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get car by ID
exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id)
      .populate("owner", "name email phone address")
      .populate("reviews.user", "name profileImage");

    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    res.status(200).json({ success: true, car });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create car (Owner only)
exports.createCar = async (req, res) => {
  try {
    const {
      title,
      brand,
      model,
      year,
      price,
      transmission,
      fuelType,
      seats,
      doors,
      description,
      image,
      features,
    } = req.body;

    const car = new Car({
      title,
      brand,
      model,
      year,
      price,
      transmission,
      fuelType,
      seats,
      doors,
      description,
      image,
      features: features || [],
      owner: req.user.id,
    });

    await car.save();

    res.status(201).json({
      success: true,
      message: "Car added successfully",
      car,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update car (Owner only)
exports.updateCar = async (req, res) => {
  try {
    let car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    // Check if user is owner
    if (car.owner.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized to update this car" });
    }

    car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Car updated successfully",
      car,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete car (Owner only)
exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    // Check if user is owner
    if (car.owner.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized to delete this car" });
    }

    await Car.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Car deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get owner cars
exports.getOwnerCars = async (req, res) => {
  try {
    const cars = await Car.find({ owner: req.user.id });

    res.status(200).json({
      success: true,
      count: cars.length,
      cars,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add review
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    const review = {
      user: req.user.id,
      rating,
      comment,
    };

    car.reviews.push(review);

    // Update average rating
    const totalRating = car.reviews.reduce((sum, r) => sum + r.rating, 0);
    car.rating = totalRating / car.reviews.length;

    await car.save();

    res.status(201).json({
      success: true,
      message: "Review added successfully",
      car,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
