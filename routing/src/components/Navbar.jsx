import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const links = ["Home", "About", "Projects"];

  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <NavLink to="/" className="text-teal-600 font-bold text-lg">
          LOGO
        </NavLink>

        {/* Nav Links */}
        <nav className="flex gap-5">
          {links.map((index) => (
            <NavLink
              key={index}
              to={index === 'Home' ? "/" : `/${index.toLowerCase()}`}
              className={({ isActive }) =>
                `transition hover:text-teal-600 ${
                  isActive ? "text-teal-700 font-bold" : "text-gray-500"
                }`
              }
            >
              {index}
            </NavLink>
          ))}
        </nav>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="bg-teal-600 text-white px-4 py-2 rounded-md">
            Login
          </button>
          <button className="bg-gray-100 text-teal-600 px-4 py-2 rounded-md hidden sm:block">
            Register
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
