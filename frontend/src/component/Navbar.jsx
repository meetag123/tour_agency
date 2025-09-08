
import React, { useState } from "react";
import logo from "../assets/logo.svg";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload(); // Ensures UI updates
  };

  return (
    <div className="bg-white  top-0 w-full z-50 shadow">
      <div className="flex justify-between items-center mx-auto max-w-7xl px-6 py-4">
        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="Logo" className="h-8" />
        </Link>

        {/* Hamburger Icon for Mobile */}
        <button
          className="md:hidden  focus:outline-none"
          onClick={toggleMenu}
        >
          ☰
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#service" className="hover:text-[#F1A501] transition">
            Service
          </a>
          <a href="#destination" className="hover:text-[#F1A501] transition">
            Destination
          </a>
          <a href="#booking" className="hover:text-[#F1A501] transition">
            Booking
          </a>
          <a href="#testinmonial" className="hover:text-[#F1A501] transition">
            Testimonial
          </a>
          {!isLoggedIn && (
            <>
              <Link to="/login" className="hover:text-[#F1A501] transition">
                Login
              </Link>
              <Link
                to="/signup"
                className="text-gray-600 border border-gray-300 rounded-md px-4 py-2 hover:bg-black hover:text-white ml-2"
              >
                Sign Up
              </Link>
            </>
          )}
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="ml-4 text-gray-600 border border-gray-300 rounded-md px-4 py-2 hover:bg-yellow-400 hover:text-white transition"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
