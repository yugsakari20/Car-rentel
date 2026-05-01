const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide car title"],
    trim: true,
  },
  brand: {
    type: String,
    required: [true, "Please provide car brand"],
    trim: true,
  },
  model: {
    type: String,
    required: [true, "Please provide car model"],
    trim: true,
  },
  year: {
    type: Number,
    required: [true, "Please provide car year"],
  },
  price: {
    type: Number,
    required: [true, "Please provide rental price per day"],
  },
  transmission: {
    type: String,
    enum: ["Manual", "Automatic"],
    default: "Automatic",
  },
  fuelType: {
    type: String,
    enum: ["Petrol", "Diesel", "Hybrid", "Electric"],
    default: "Petrol",
  },
  seats: {
    type: Number,
    required: true,
    default: 5,
  },
  doors: {
    type: Number,
    default: 4,
  },
  mileage: {
    type: String,
    default: "",
  },
  description: {
    type: String,
    default: "",
  },
  image: {
    type: String,
    default: "",
  },
  additionalImages: [
    {
      type: String,
    },
  ],
  features: [
    {
      type: String,
    },
  ],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  reviews: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      rating: Number,
      comment: String,
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Car", carSchema);
