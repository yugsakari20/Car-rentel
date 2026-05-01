import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import { bookingsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const fetchMyBookings = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      const response = await bookingsAPI.getUserBookings();
      setBookings(response.data.bookings || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBookings();
  }, [isAuthenticated]);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto">
      <Title
        title="My Bookings"
        subTitle="View and manage your all car bookings"
        align="left"
      />

      {error && (
        <div className="text-center py-10">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="text-center py-10">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900"></div>
          <p className="mt-2 text-slate-600">Loading your bookings...</p>
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">You haven't made any bookings yet.</p>
        </div>
      ) : (
        <div className="space-y-6 mt-10">
          {bookings.map((booking, index) => (
            <div
              key={booking._id}
              className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 p-6 border border-borderColor rounded-[32px] bg-white shadow-sm shadow-slate-200/30 transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Car image + Info */}
              <div className="rounded-[28px] overflow-hidden bg-slate-100 h-72">
                <img
                  src={booking.car?.image || assets.car_image1}
                  alt={`${booking.car?.brand} ${booking.car?.model}`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">
                        Booking #{booking._id?.slice(-6)}
                      </p>
                      <h2 className="text-2xl font-semibold mt-2">
                        {booking.car?.brand} {booking.car?.model}
                      </h2>
                      <p className="text-gray-500 mt-1">
                        {booking.car?.fuelType} • {booking.car?.transmission} •{" "}
                        {booking.car?.year}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold ${
                        booking.status === "confirmed"
                          ? "bg-green-400/15 text-green-600"
                          : booking.status === "pending"
                            ? "bg-yellow-400/15 text-yellow-600"
                            : "bg-red-400/15 text-red-600"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-gray-500 text-sm">Rental Period</p>
                      <p className="mt-2 font-medium">
                        {new Date(booking.startDate).toLocaleDateString()} –{" "}
                        {new Date(booking.endDate).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-gray-500 text-sm">Booked On</p>
                      <p className="mt-2 font-medium">
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-gray-500 text-sm">Total Price</p>
                      <p className="mt-2 font-medium text-lg">
                        ${booking.totalPrice}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-gray-500 text-sm">Duration</p>
                      <p className="mt-2 font-medium">
                        {booking.totalDays} day
                        {booking.totalDays > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
