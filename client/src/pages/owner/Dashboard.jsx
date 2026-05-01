import React, { useEffect, useMemo, useState } from "react";
import Title from "../../components/Title";
import { assets } from "../../assets/assets";
import { carsAPI, bookingsAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user, loading: authLoading, isAuthenticated } = useAuth();
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (!isAuthenticated || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const [carsResponse, bookingsResponse] = await Promise.all([
          carsAPI.getOwnerCars(),
          bookingsAPI.getOwnerBookings(),
        ]);

        setCars(carsResponse.data.cars || []);
        setBookings(bookingsResponse.data.bookings || []);
      } catch (fetchError) {
        console.error("Dashboard fetch error:", fetchError);
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      fetchData();
    }
  }, [authLoading, isAuthenticated, user]);

  const totalCars = cars.length;
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(
    (booking) => booking.status === "pending",
  ).length;
  const completedBookings = bookings.filter(
    (booking) =>
      booking.status === "confirmed" || booking.status === "completed",
  ).length;

  const summaryCards = [
    {
      title: "Total Cars",
      value: totalCars,
      icon: assets.carIcon,
      iconBg: "bg-sky-100 text-sky-600",
    },
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: assets.listIconColored,
      iconBg: "bg-violet-100 text-violet-600",
    },
    {
      title: "Pending Bookings",
      value: pendingBookings,
      icon: assets.cautionIconColored,
      iconBg: "bg-amber-100 text-amber-700",
    },
    {
      title: "Completed Bookings",
      value: completedBookings,
      icon: assets.check_icon,
      iconBg: "bg-emerald-100 text-emerald-700",
    },
  ];

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, 4);
  }, [bookings]);

  const monthlyRevenue = useMemo(() => {
    const revenueByMonth = bookings.reduce((acc, booking) => {
      const date = new Date(booking.createdAt);
      const month = `${date.getFullYear()}-${String(
        date.getMonth() + 1,
      ).padStart(2, "0")}`;
      acc[month] =
        (acc[month] || 0) + (booking.totalPrice || booking.price || 0);
      return acc;
    }, {});

    const latestMonth = Object.keys(revenueByMonth).sort().pop();
    return latestMonth ? revenueByMonth[latestMonth] : 0;
  }, [bookings]);

  if (loading) {
    return (
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900 mx-auto"></div>
        <p className="mt-4 text-slate-600">Loading dashboard data...</p>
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
        title="Admin Dashboard"
        subTitle="A clean overview of cars, bookings, and revenue."
        align="left"
      />

      <div className="grid gap-6 mt-10 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <div
            key={card.title}
            className="group rounded-3xl border border-borderColor bg-white p-6 shadow-sm shadow-slate-200/30 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-[0.25em]">
                  {card.title}
                </p>
                <p className="mt-4 text-4xl font-semibold">{card.value}</p>
              </div>
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-3xl ${card.iconBg}`}
              >
                <img src={card.icon} alt={card.title} className="w-7 h-7" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 mt-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-3xl border border-borderColor bg-white p-6 shadow-sm shadow-slate-200/30">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-[0.25em]">
                Monthly Revenue
              </p>
              <p className="mt-4 text-5xl font-semibold text-slate-900">
                ${monthlyRevenue.toLocaleString()}
              </p>
              <p className="mt-3 text-sm text-gray-500 max-w-xl">
                Latest month revenue from bookings. This gives you a quick pulse
                of current earnings.
              </p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-100">
              <img
                src={assets.dashboardIconColored}
                alt="Revenue"
                className="w-10 h-10"
              />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-borderColor bg-white p-6 shadow-sm shadow-slate-200/30">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 uppercase tracking-[0.25em]">
              Recent Bookings
            </p>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              Latest 4
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {recentBookings.map((booking) => (
              <div
                key={booking._id}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden rounded-3xl bg-white shadow-sm">
                    <img
                      src={booking.car?.image || assets.car_image1}
                      alt={`${booking.car?.brand || "Car"} ${booking.car?.model || "Details"}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-slate-900">
                        {booking.car?.brand} {booking.car?.model}
                      </p>
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                          booking.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-gray-500">
                      {new Date(booking.startDate).toLocaleDateString()} →{" "}
                      {new Date(booking.endDate).toLocaleDateString()}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <img
                        src={assets.location_icon_colored}
                        alt="Route"
                        className="h-3.5 w-3.5"
                      />
                      <span>
                        {booking.pickupLocation} to {booking.dropoffLocation}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">
                      $
                      {(
                        (booking.totalPrice || booking.price) ??
                        0
                      ).toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Booked {new Date(booking.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
