import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import Loader from "../components/Loader";
import { carsAPI, bookingsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const CarsDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  const currency = import.meta.env.CURRENCY || "$";

  // Use placeholder image if car image is not available or is a blob URL
  const getCarImage = () => {
    if (car?.image && !car.image.startsWith("blob:")) {
      return car.image;
    }
    // Use a default car image from assets
    return assets.main_car;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const pickupDate = e.target["pickup-date"].value;
    const returnDate = e.target["return-date"].value;
    const pickupLocation = e.target["pickup-location"].value.trim();
    const dropoffLocation = e.target["dropoff-location"].value.trim();

    if (!pickupDate || !returnDate) {
      alert("Please select both pickup and return dates");
      return;
    }

    if (!pickupLocation || !dropoffLocation) {
      alert("Please enter both pickup and dropoff locations");
      return;
    }

    const startDate = new Date(pickupDate);
    const endDate = new Date(returnDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (startDate < today) {
      alert("Pickup date cannot be in the past");
      return;
    }

    if (endDate <= startDate) {
      alert("Return date must be after pickup date");
      return;
    }

    setBookingLoading(true);

    try {
      const bookingData = {
        carId: id,
        startDate: pickupDate,
        endDate: returnDate,
        pickupLocation,
        dropoffLocation,
      };

      const response = await bookingsAPI.createBooking(bookingData);

      if (response.data.success) {
        // Redirect to my bookings page to show the dashboard
        navigate("/my-bookings");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert(
        error.response?.data?.message ||
          "Failed to create booking. Please try again.",
      );
    } finally {
      setBookingLoading(false);
    }
  };

  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        console.log("Fetching car details for ID:", id);
        const response = await carsAPI.getCarById(id);
        console.log("API Response:", response);

        if (response?.data?.success && response?.data?.car) {
          setCar(response.data.car);
        } else {
          setError("Car not found or invalid response from server");
        }
      } catch (err) {
        console.error("Error fetching car details:", err);

        if (err.response?.status === 404) {
          setError("Car not found");
        } else if (err.response?.status === 500) {
          setError("Server error. Please try again later.");
        } else {
          setError("Failed to load car details. Please check your connection.");
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCarDetails();
    } else {
      setError("Invalid car ID");
      setLoading(false);
    }
  }, [id]);

  // 🔄 Loading state
  if (loading) return <Loader />;

  // ❌ Error state
  if (error) {
    return (
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16 text-center">
        <p className="text-red-600">{error}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
        >
          Go Back
        </button>
      </div>
    );
  }

  // 🚫 No car found
  if (!car) {
    return (
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16 text-center">
        <p className="text-gray-600">Car not found</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-500 cursor-pointer"
      >
        <img
          src={assets.arrow_icon}
          alt="back"
          className="rotate-180 opacity-65"
        />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2">
          <img
            src={getCarImage()}
            alt="car"
            className="w-full h-auto md:max-h-100 object-cover rounded-xl mb-6 shadow-md"
          />

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold">
                {car.brand} {car.model}
              </h1>
              <p className="text-gray-500 text-lg">
                {car.fuelType} • {car.transmission} • {car.year}
              </p>
            </div>

            <hr className="border border-gray-200 my-6" />

            {/* specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  icon: assets.users_icon,
                  text: `${car.seats} Seats`,
                },
                { icon: assets.fuel_icon, text: car.fuelType },
                { icon: assets.car_icon, text: car.transmission },
                { icon: assets.location_icon, text: "Available" },
              ].map(({ icon, text }) => (
                <div
                  key={text}
                  className="flex flex-col items-center bg-light p-4 rounded-lg"
                >
                  <img src={icon} alt="" className="h-5 mb-2" />
                  {text}
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h1 className="text-xl font-medium mb-3">Description</h1>
              <p className="text-gray-500">{car.description}</p>
            </div>

            {/* Features */}
            <div>
              <h1 className="text-xl font-medium mb-3">Features</h1>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "360 Camera",
                  "Bluetooth",
                  "GPS",
                  "Heated Seats",
                  "Rear View Mirror",
                ].map((item) => (
                  <li key={item} className="flex items-center text-gray-500">
                    <img src={assets.check_icon} className="h-4 mr-2" alt="" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <form
          onSubmit={handleSubmit}
          className="shadow-lg h-max sticky top-20 rounded-xl p-6 space-y-6 text-gray-500"
        >
          <p className="flex items-center justify-between text-2xl text-gray-800 font-semibold">
            {currency}
            {car.price}
            <span className="text-base text-gray-400 font-normal">per day</span>
          </p>

          <hr className="border-borderColor my-6" />

          {/* Pickup date */}
          <div className="flex flex-col gap-2">
            <label htmlFor="pickup-date">Pickup Date</label>
            <input
              type="date"
              id="pickup-date"
              className="border border-borderColor px-3 py-2 rounded-lg"
              required
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          {/* Return date */}
          <div className="flex flex-col gap-2">
            <label htmlFor="return-date">Return Date</label>
            <input
              type="date"
              id="return-date"
              className="border border-borderColor px-3 py-2 rounded-lg"
              required
            />
          </div>

          {/* Pickup location */}
          <div className="flex flex-col gap-2">
            <label htmlFor="pickup-location">Pickup Location</label>
            <input
              type="text"
              id="pickup-location"
              name="pickup-location"
              className="border border-borderColor px-3 py-2 rounded-lg"
              placeholder="Enter pickup location"
              required
            />
          </div>

          {/* Dropoff location */}
          <div className="flex flex-col gap-2">
            <label htmlFor="dropoff-location">Dropoff Location</label>
            <input
              type="text"
              id="dropoff-location"
              name="dropoff-location"
              className="border border-borderColor px-3 py-2 rounded-lg"
              placeholder="Enter dropoff location"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={bookingLoading}
            className="w-full bg-primary hover:bg-primary-dull transition-all py-3 font-medium text-white rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {bookingLoading ? "Processing..." : "Book Now"}
          </button>

          <p className="text-center text-sm">
            No credit card required to reserve
          </p>
        </form>
      </div>
    </div>
  );
};

export default CarsDetails;
