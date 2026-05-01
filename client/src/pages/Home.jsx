import React from "react";
import Hero from "../components/Hero";
import FeaturedSection from "../components/FeaturedSection";
import Banner from "../components/Banner";
import Testimonial from "../components/Testimonial";
import Newslatter from "../components/Newslatter";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <Hero />

      {/* Add Car button for owners */}
      {user?.role === "owner" && (
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-4">
          <div className="flex justify-end">
            <button
              onClick={() => navigate("/owner/add-car")}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Add New Car
            </button>
          </div>
        </div>
      )}

      <FeaturedSection />
      <Banner />
      <Testimonial />
      <Newslatter />
    </>
  );
};

export default Home;
