import React, { useState } from "react";
import { assets, menuLinks } from "../assets/assets";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const location = useLocation();
  const [open, setopen] = useState(false);
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div
      className={`flex items-center justify-between px-6 md:px-16 1g:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all ${location.pathname === "/" && "bg-light"}`}
    >
      <Link to="/">
        <img src={assets.logo} alt="logo" className="h-8" />
      </Link>

      <button onClick={() => setopen(!open)} className="sm:hidden p-2">
        <img
          src={open ? assets.close_icon : assets.menu_icon}
          alt="menu"
          className="h-6 w-6"
        />
      </button>

      <div
        className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row
items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${location.pathname === "/" ? "bg-light" : "bg-white"} ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}
      >
        {menuLinks.map((link, index) => (
          <Link key={index} to={link.path}>
            {link.name}
          </Link>
        ))}

        <div className="hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56">
          <input
            type="text"
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            placeholder="search products"
          />
          <img src={assets.search_icon} alt="search icon" />
        </div>
        <div className="flex max-sm:flex-col items-start sm:items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="cursor-pointer">
                Profile
              </Link>
              <Link to="/my-bookings" className="cursor-pointer">
                My Bookings
              </Link>
              {user?.role === "owner" || user?.role === "admin" ? (
                <button
                  onClick={() => navigate("/owner")}
                  className="cursor-pointer"
                >
                  Dashboard
                </button>
              ) : (
                <div className="relative group">
                  <button className="cursor-pointer text-gray-400">
                    Become Owner
                  </button>
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <p className="text-sm text-gray-600 mb-3">
                      Want to list your car for rent?
                    </p>
                    <button
                      onClick={() => navigate("/register")}
                      className="w-full bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 text-sm"
                    >
                      Register as Car Owner
                    </button>
                  </div>
                </div>
              )}
              <button
                onClick={handleLogout}
                className="cursor-pointer px-6 py-2 bg-red-500 hover:bg-red-600 transition-all text-white rounded-lg"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="cursor-pointer px-6 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg"
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>

      <button
        className="sm:hidden cursor-pointer"
        aria-label="Menu"
        onClick={() => setopen(!open)}
      >
        <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
      </button>
    </div>
  );
};

export default Navbar;
