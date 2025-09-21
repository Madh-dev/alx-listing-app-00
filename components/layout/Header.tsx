// components/layout/Header.tsx
"use client";
import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">StayFinder</h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search..."
          className="w-1/3 border rounded-full px-4 py-2 focus:outline-none"
        />

        {/* Navigation + Auth */}
        <div className="flex gap-6 items-center">
          <nav className="hidden md:flex gap-4 text-gray-600">
            <a href="#">Rooms</a>
            <a href="#">Mansion</a>
            <a href="#">Countryside</a>
            <a href="#">Villas</a>
          </nav>
          <button className="px-4 py-2 border rounded">Sign in</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            Sign up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
