import React, { useEffect, useState } from "react";
import Title from "../../components/Title";
import { assets } from "../../assets/assets";
import { bookingsAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { isAuthenticated, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      if (!isAuthenticated && !authLoading) {
        navigate("/login");
        return;
      }

      if (!user?.role) {
        setLoading(false);
        return;
      }

      try {
        const response = await bookingsAPI.getOwnerBookings();
        setBookings(response.data.bookings || []);
      } catch (fetchError) {
        console.error("Error fetching owner bookings:", fetchError);
        setError("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      fetchBookings();
    }
  }, [authLoading, isAuthenticated, user, navigate]);

  const handleChangeStatus = (bookingId, nextStatus) => {
    setBookings((current) =>
      current.map((booking) =>
        booking._id === bookingId
          ? { ...booking, status: nextStatus }
          : booking,
      ),
    );
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((current) =>
      current.filter((booking) => booking._id !== bookingId),
    );
  };

  if (loading) {
    return (
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900 mx-auto"></div>
        <p className="mt-4 text-slate-600">Loading bookings...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto text-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto">
      <Title
        title="Manage Bookings"
        subTitle="Review bookings, update status, and take action on each reservation."
        align="left"
      />

      {bookings.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-borderColor bg-white p-10 text-center text-slate-600 shadow-sm shadow-slate-200/30">
          No bookings found yet.
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          {bookings.map((booking, index) => {
            const totalDays =
              (new Date(booking.endDate).getTime() -
                new Date(booking.startDate).getTime()) /
              (1000 * 60 * 60 * 24);
            const dateRange = `${new Date(booking.startDate).toLocaleDateString()} → ${new Date(booking.endDate).toLocaleDateString()}`;

            return (
              <div
                key={booking._id}
                className="grid gap-6 rounded-[32px] border border-borderColor bg-white p-6 shadow-sm shadow-slate-200/30 md:grid-cols-[220px_1fr]"
              >
                <div className="rounded-[28px] overflow-hidden bg-slate-100">
                  <img
                    src={booking.car?.image}
                    alt={`${booking.car?.brand} ${booking.car?.model}`}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.28em] text-gray-500">
                          Booking #{index + 1}
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                          {booking.car?.brand} {booking.car?.model}
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                          {booking.car?.category} • {booking.car?.year}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                          booking.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : booking.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                          Date Range
                        </p>
                        <p className="mt-2 font-semibold text-slate-900">
                          {dateRange}
                        </p>
                      </div>
                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                          Total Price
                        </p>
                        <p className="mt-2 font-semibold text-slate-900">
                          $
                          {(
                            (booking.totalPrice || booking.price) ??
                            0
                          ).toLocaleString()}{" "}
                          • {totalDays + 1} days
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                          Pickup
                        </p>
                        <p className="mt-2 text-sm font-semibold text-slate-900">
                          {booking.pickupLocation}
                        </p>
                      </div>
                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                          Return
                        </p>
                        <p className="mt-2 text-sm font-semibold text-slate-900">
                          {booking.dropoffLocation}
                        </p>
                      </div>
                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                          Booked On
                        </p>
                        <p className="mt-2 text-sm font-semibold text-slate-900">
                          {new Date(booking.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-3">
                      {booking.status !== "confirmed" && (
                        <button
                          type="button"
                          onClick={() =>
                            handleChangeStatus(booking._id, "confirmed")
                          }
                          className="inline-flex items-center gap-2 rounded-3xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                        >
                          Confirm
                        </button>
                      )}
                      {booking.status !== "cancelled" && (
                        <button
                          type="button"
                          onClick={() =>
                            handleChangeStatus(booking._id, "cancelled")
                          }
                          className="inline-flex items-center gap-2 rounded-3xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCancelBooking(booking._id)}
                      className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-slate-100"
                    >
                      <img
                        src={assets.delete_icon}
                        alt="Delete"
                        className="h-4 w-4"
                      />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ManageBookings;
