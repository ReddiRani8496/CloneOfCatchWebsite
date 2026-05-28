import React from "react";
import { Link } from "react-router-dom";
import logo from "./logo.png";

const RecipieHeader = () => {
  return (
    <header className="bg-white shadow-md py-4 px-6">
      <nav className="flex justify-between items-center max-w-screen-xl mx-auto">
        <div className="flex items-center">
          <Link to="/">
            <img src={logo} alt="Logo" className="h-12 mr-2" />
          </Link>
        </div>

        <ul className="hidden md:flex space-x-6 text-gray-700">
          <li>
            <a href="/" className="hover:text-gray-900">
              Home
            </a>
          </li>
        </ul>

        <button className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition">
          Go To Catch Foods
        </button>

        <button
          className="md:hidden flex items-center text-gray-700 focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default RecipieHeader;
