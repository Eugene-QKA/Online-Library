import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ menuOpen, setMenuOpen }) {
  const navigate = useNavigate(); // <-- add useNavigate

  return (
    <nav className="fixed w-full top-0 left-0 z-50 backdrop-blur-md bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-indigo-600">📚 Digital Library</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
          <Link to="/library" className="hover:text-indigo-600 transition">Library</Link>
          <Link to="/about" className="hover:text-indigo-600 transition">About</Link>
          <Link to="/contact" className="hover:text-indigo-600 transition">Contact</Link>
        </div>



        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-gray-700"
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-4 shadow">
          <Link to="/" className="block hover:text-indigo-600 transition">Home</Link>
          <Link to="/library" className="block hover:text-indigo-600 transition">Library</Link>
          <Link to="/about" className="block hover:text-indigo-600 transition">About</Link>
          <Link to="/contact" className="block hover:text-indigo-600 transition">Contact</Link>
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg hover:shadow-lg hover:from-purple-500 hover:to-indigo-500 transition"
          >
            Login
          </button>
        </div>
      )}
    </nav>
  );
}
