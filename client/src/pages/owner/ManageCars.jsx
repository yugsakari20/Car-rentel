import React, { useEffect, useState } from "react";
import Title from "../../components/Title";
import { assets } from "../../assets/assets";
import { carsAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const ManageCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const fetchOwnerCars = async () => {
      try {
        console.log("Fetching owner cars...");
        const response = await carsAPI.getOwnerCars();
        console.log("Owner cars response:", response.data);
        setCars(response.data.cars);
      } catch (error) {
        console.error("Error fetching owner cars:", error);
        console.error("Error response:", error.response);
        setError("Failed to load cars");
      } finally {
        setLoading(false);
      }
    };

    if (user?.role === "owner" || user?.role === "admin") {
      console.log("User is owner/admin, fetching cars...");
      fetchOwnerCars();
    } else {
      console.log("User role:", user?.role);
      setLoading(false);
    }
  }, [user]);

  const handleToggleAvailability = async (carId) => {
    try {
      // Update local state optimistically
      setCars((current) =>
        current.map((car) =>
          car._id === carId ? { ...car, isAvailable: !car.isAvailable } : car,
        ),
      );

      // TODO: Call API to update availability on server
      // await carsAPI.updateCar(carId, { isAvailable: !currentAvailability });
    } catch (error) {
      console.error("Error updating availability:", error);
      // Revert optimistic update on error
      setCars((current) =>
        current.map((car) =>
          car._id === carId ? { ...car, isAvailable: !car.isAvailable } : car,
        ),
      );
    }
  };

  const handleDeleteCar = async (carId) => {
    if (!window.confirm("Are you sure you want to delete this car?")) {
      return;
    }

    try {
      await carsAPI.deleteCar(carId);
      setCars((current) => current.filter((car) => car._id !== carId));
    } catch (error) {
      console.error("Error deleting car:", error);
      setError("Failed to delete car");
    }
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto">
      <Title
        title="Manage Cars"
        subTitle="View and update the car listings, status, and actions."
        align="left"
      />

      {error && (
        <div className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-10 flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900 mx-auto"></div>
            <p className="mt-2 text-slate-600">Loading your cars...</p>
          </div>
        </div>
      ) : cars.length === 0 ? (
        <div className="mt-10 text-center">
          <div className="rounded-3xl border border-borderColor bg-white p-12 shadow-sm shadow-slate-200/30">
            <img
              src={assets.car_icon || "/car-placeholder.png"}
              alt="No cars"
              className="mx-auto h-16 w-16 opacity-50"
            />
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              No cars found
            </h3>
            <p className="mt-2 text-slate-600">
              You haven't added any cars yet. Start by adding your first car
              listing.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cars.map((car) => (
            <div
              key={car._id}
              className="rounded-3xl border border-borderColor bg-white p-6 shadow-sm shadow-slate-200/30"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100">
                    <img
                      src={car.image || "/car-placeholder.png"}
                      alt={`${car.brand} ${car.model}`}
                      className="h-full w-full rounded-3xl object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-slate-900">
                      {car.brand} {car.model}
                    </p>
                    <p className="text-sm text-gray-500">{car.year}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    car.isAvailable
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {car.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                    Price per day
                  </p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">
                    ${car.price}
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                    Year
                  </p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">
                    {car.year}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                    Transmission
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {car.transmission}
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                    Fuel type
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {car.fuelType}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                    Seating capacity
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {car.seats} seats
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                    Doors
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {car.doors} doors
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                  Description
                </p>
                <p className="mt-2 text-sm text-gray-600">{car.description}</p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleAvailability(car._id)}
                    className="inline-flex items-center gap-2 rounded-3xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <img
                      src={assets.check_icon}
                      alt="Toggle"
                      className="h-4 w-4"
                    />
                    {car.isAvailable ? "Mark Unavailable" : "Mark Available"}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteCar(car._id)}
                  className="inline-flex items-center gap-2 rounded-3xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
                >
                  <img
                    src={assets.delete_icon}
                    alt="Delete"
                    className="h-4 w-4"
                  />
                  Delete Car
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageCars;
