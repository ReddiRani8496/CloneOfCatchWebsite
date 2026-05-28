import React, { useState } from "react";
import { Link } from "react-router-dom";
import gravies from "../assets/productrange/Gravies.png";
import hing from "../assets/productrange/hing.png";
import mixedSpices from "../assets/productrange/mixedSpices.webp";
import straightSpices from "../assets/productrange/straightspices.png";
import wholespices from "../assets/productrange/wholespices.png";
import cookingpaste from "../assets/productrange/cookingpaste.png";
import logo from "./logo.png";

function Header() {
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  return (
    <>
      <header className="bg-white shadow-md z-20 relative">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          <Link to="/">
            <img src={logo} alt="Catch Logo" className="h-12" />
          </Link>
          <nav>
            <ul className="flex space-x-6 text-gray-700 relative">
              <li>
                <Link to="/" className="hover:text-red-500">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-red-500">
                  About Catch
                </Link>
              </li>

              <li
                onMouseEnter={() => setDropdownVisible(true)}
                onMouseLeave={(e) => {
                  if (!e.relatedTarget?.closest(".dropdown-content")) {
                    setDropdownVisible(false);
                  }
                }}
                className="relative"
              >
                <button className="hover:text-red-500">Product Range</button>
              </li>
              <li>
                <Link to="catch-recipe" className="hover:text-red-500">
                  Catch Kitchen
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-red-500">
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Order Online
          </button>
        </div>
      </header>

      {isDropdownVisible && (
        <div
          onMouseEnter={() => setDropdownVisible(true)}
          onMouseLeave={() => setDropdownVisible(false)}
          className="absolute z-20 left-10 top-[55px] right-40 w-auto bg-white shadow-lg border-t border-gray-200 rounded-md  dropdown-content"
        >
          <div className="container mx-auto p-6 grid grid-cols-4 gap-2 mb-2">
            <div className="flex flex-col items-center shadow-md">
              <Link to="/singlespices">
                <img
                  src={straightSpices}
                  alt="Single/Straight Spices"
                  className="h-[100px] mb-2"
                />
                <p>Single/Straight Spices</p>
              </Link>
            </div>

            <div className="flex flex-col items-center shadow-md">
              <Link to="/mixedspices">
                <img
                  src={mixedSpices}
                  alt="Mixed Spices / Blends"
                  className="h-[100px] mb-2"
                />
                <p>Mixed Spices / Blends</p>
              </Link>
            </div>
            <div className="flex flex-col items-center shadow-md">
              <Link to="/wholespices">
                <img
                  src={wholespices}
                  alt="Whole Spices"
                  className="h-[100px] mb-2"
                />
                <p>Whole Spices</p>
              </Link>
            </div>
            <div className="flex flex-col items-center shadow-md">
              <Link to="/hing">
                <img src={hing} alt="Hing" className="h-[100px] mb-2" />
                <p>Hing</p>
              </Link>
            </div>
            <div className="flex flex-col items-center shadow-md">
              <Link to="/cookingpaste">
                <img
                  src={cookingpaste}
                  alt="Cooking Paste"
                  className="h-[100px] mb-2"
                />
                <p>Cooking Paste</p>
              </Link>
            </div>
            <div className="flex flex-col items-center shadow-md">
              <Link to="/gravies">
                <img src={gravies} alt="Gravies" className="h-[100px] mb-2" />
                <p>Gravies</p>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
