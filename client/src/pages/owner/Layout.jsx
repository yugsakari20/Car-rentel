import React, { useEffect } from "react";
import NavbarOwner from "../../components/owner/NavbarOwner";
import SideBar from "../../components/owner/SideBar";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Layout = () => {
  const { user, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Layout - Auth status:", isAuthenticated);
    console.log("Layout - User:", user);
    console.log("Layout - User role:", user?.role);

    if (!loading && !isAuthenticated) {
      console.log("Layout - Redirecting to login");
      navigate("/login");
      return;
    }

    if (!loading && user && user?.role !== "owner" && user?.role !== "admin") {
      console.log("Layout - User is not owner/admin, redirecting to home");
      navigate("/");
      return;
    }
  }, [isAuthenticated, user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Access Denied
          </h2>
          <p className="text-gray-600 mb-6">
            You need to be logged in to access this page.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  if (user?.role !== "owner" && user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Owner Access Required
          </h2>
          <p className="text-gray-600 mb-6">
            This page is only accessible to car owners. To become a car owner,
            please register a new account with "Car Owner" selected.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => navigate("/register")}
              className="block w-full bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
            >
              Register as Car Owner
            </button>
            <button
              onClick={() => navigate("/")}
              className="block w-full bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <NavbarOwner />
      <div className="flex">
        <SideBar />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
