import React, { useEffect, useState } from "react";
import Title from "../../components/Title";
import { assets } from "../../assets/assets";
import { carsAPI } from "../../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AddCar = () => {
  const [formData, setFormData] = useState({
    title: "",
    brand: "",
    model: "",
    year: "",
    price: "",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: "5",
    doors: "4",
    description: "",
    features: [],
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  // Check authentication and role
  useEffect(() => {
    console.log("AddCar - Auth status:", isAuthenticated);
    console.log("AddCar - User:", user);
    console.log("AddCar - User role:", user?.role);

    if (!isAuthenticated) {
      console.log("AddCar - Redirecting to login");
      navigate("/login");
      return;
    }

    if (user?.role !== "owner" && user?.role !== "admin") {
      console.log("AddCar - Access denied, user role:", user?.role);
      setError("Access denied. Only owners can add cars.");
      setTimeout(() => navigate("/"), 3000);
      return;
    }
  }, [isAuthenticated, user, navigate]);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFeatureChange = (event) => {
    const { value, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      features: checked
        ? [...prev.features, value]
        : prev.features.filter((f) => f !== value),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    console.log("Submitting car data:", formData);
    console.log("Current user:", user);
    console.log("Is authenticated:", isAuthenticated);

    try {
      // For now, we'll skip image upload and use a placeholder
      const carData = {
        ...formData,
        year: parseInt(formData.year),
        price: parseFloat(formData.price),
        seats: parseInt(formData.seats),
        doors: parseInt(formData.doors),
        image: imagePreview || "", // Placeholder
      };

      console.log("Sending car data to API:", carData);

      const response = await carsAPI.createCar(carData);
      console.log("Car created successfully:", response.data);

      navigate("/owner/manage-cars");
    } catch (error) {
      console.error("Error creating car:", error);
      console.error("Error response:", error.response);
      setError(error.message || "Failed to add car");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto">
      <Title
        title="List Your Car"
        subTitle="Upload your car image and add details to create a new listing."
        align="left"
      />

      <form onSubmit={handleSubmit} className="mt-10 space-y-8">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="rounded-3xl border border-borderColor bg-white p-6 shadow-sm shadow-slate-200/30">
            <p className="mb-5 text-sm font-semibold text-slate-900">
              Upload Car Photo
            </p>
            <label className="group flex h-72 w-full cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 text-center transition hover:border-primary/80 hover:bg-slate-100">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Car preview"
                  className="h-full w-full rounded-3xl object-cover"
                />
              ) : (
                <>
                  <img
                    src={assets.upload_icon}
                    alt="Upload"
                    className="mb-4 h-12 w-12"
                  />
                  <p className="text-sm font-semibold text-slate-900">
                    Upload a photo of your car
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    PNG, JPG, or JPEG. Max size 5MB.
                  </p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) =>
                  setImageFile(event.target.files?.[0] || null)
                }
              />
            </label>

            {imagePreview && (
              <button
                type="button"
                onClick={() => setImageFile(null)}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Remove Photo
              </button>
            )}
          </div>

          <div className="grid gap-6">
            <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Title
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="2024 Toyota Corolla"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                required
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Brand
                </label>
                <input
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="Toyota"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  required
                />
              </div>

              <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Model
                </label>
                <input
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="Corolla"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Year
                </label>
                <input
                  name="year"
                  type="number"
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="2024"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Daily Price ($)
                </label>
                <input
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="150"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Seats
                </label>
                <input
                  name="seats"
                  type="number"
                  value={formData.seats}
                  onChange={handleChange}
                  placeholder="5"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  required
                />
              </div>

              <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Doors
                </label>
                <input
                  name="doors"
                  type="number"
                  value={formData.doors}
                  onChange={handleChange}
                  placeholder="4"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Fuel Type
                </label>
                <select
                  name="fuelType"
                  value={formData.fuelType}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                >
                  <option>Petrol</option>
                  <option>Diesel</option>
                  <option>Hybrid</option>
                  <option>Electric</option>
                </select>
              </div>

              <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Transmission
                </label>
                <select
                  name="transmission"
                  value={formData.transmission}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                >
                  <option>Automatic</option>
                  <option>Manual</option>
                  <option>Semi-Automatic</option>
                </select>
              </div>
            </div>

            <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                placeholder="Write a brief description of your car"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <div className="rounded-3xl border border-borderColor bg-white p-5 shadow-sm shadow-slate-200/30">
              <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Features
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Air Conditioning",
                  "Bluetooth",
                  "GPS",
                  "Backup Camera",
                  "Heated Seats",
                  "Sunroof",
                  "Cruise Control",
                  "Apple CarPlay",
                ].map((feature) => (
                  <label key={feature} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      value={feature}
                      checked={formData.features.includes(feature)}
                      onChange={handleFeatureChange}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {error && <p className="text-sm text-rose-600 text-center">{error}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Listing Car..." : "List Your Car"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCar;
