import React, { useState } from "react";
import facebook from "../assets/SocialMedia_Facebook-Outline-128.webp";
import twiter from "../assets/twiter.webp";
import insta from "../assets/insta.webp";

const Footer = () => {
  const [activeSection, setActiveSection] = useState(null);

  const toggleSection = (section) => {
    setActiveSection((prevSection) =>
      prevSection === section ? null : section
    );
  };

  return (
    <footer className="bg-white border-t border-gray-200 py-8 pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-300 pb-2 mb-4">
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleSection("about-us")}
          >
            <h3 className="text-red-500 font-semibold group-hover:text-red-700 transition-transform duration-300">
              ABOUT US
            </h3>
            <span
              className={`text-gray-500 transition-transform duration-300 ${
                activeSection === "about-us" ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </div>
          {activeSection === "about-us" && (
            <ul className="space-y-2 text-gray-700 mt-2">
              <li>
                <a href="#" className="hover:text-red-500">
                  About Catch
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Our Promise
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  CSR
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Career
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Contact Us
                </a>
              </li>
            </ul>
          )}
        </div>

        <div className="border-b border-gray-300 pb-2 mb-4">
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleSection("product-range")}
          >
            <h3 className="text-red-500 font-semibold group-hover:text-red-700 transition-transform duration-300">
              PRODUCT RANGE
            </h3>
            <span
              className={`text-gray-500 transition-transform duration-300 ${
                activeSection === "product-range" ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </div>
          {activeSection === "product-range" && (
            <ul className="space-y-2 text-gray-700 mt-2">
              <li>
                Kitchen Range
                <ul className="pl-4 space-y-1 list-disc">
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Single/Straight Spices
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Mixed Spices / Blends
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Whole Spices
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Cooking Pastes
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Hing (Asafoetida)
                    </a>
                  </li>
                </ul>
              </li>

              <li>
                Table Top Range
                <ul className="pl-4 space-y-1 list-disc">
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Sprinklers
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Grinders
                    </a>
                  </li>
                </ul>
              </li>

              <li>
                Snacks
                <ul className="pl-4 space-y-1 list-disc">
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Not Just Nuts
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          )}
        </div>

        <div>
          <div
            className="border-b border-gray-300 flex justify-between items-center cursor-pointer"
            onClick={() => toggleSection("media")}
          >
            <h3 className="text-red-500 font-semibold group-hover:text-red-700 transition-transform duration-300">
              MEDIA
            </h3>
            <span
              className={`text-gray-500 transition-transform duration-300 ${
                activeSection === "media" ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </div>
          {activeSection === "media" && (
            <>
              <ul className="space-y-2 text-gray-700 mt-2">
                <li>
                  <a href="#" className="hover:text-red-500">
                    TVC
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-500">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-500">
                    Blog
                  </a>
                </li>
              </ul>
            </>
          )}

          <p className="mt-4">Get exclusive updates.</p>

          <form className="mt-2 flex items-center">
            <input
              type="email"
              placeholder="Email Id"
              required
              className="border border-gray-300 rounded-md py-2 px-3 w-full focus:outline-none  text-base leading-none box-border"
            />
            <button
              type="submit"
              className="bg-red-500 text-white py-2 w-1/3 rounded-md hover:bg-red-600 "
            >
              Subscribe
            </button>
          </form>

          <div className="flex space-x-4 mt-6">
            <div className="rounded-full bg-red-500 h-[40px] w-[40px] flex items-center justify-center ">
              <a href="#">
                <img
                  src={facebook}
                  alt="Facebook"
                  className="w-[20px] h-[20px]"
                />
              </a>
            </div>

            <div className="rounded-full bg-red-500 h-[40px] w-[40px] flex items-center justify-center">
              <a href="#">
                <img
                  src={insta}
                  alt="Instagram"
                  className="w-[20px] h-[20px]"
                />
              </a>
            </div>

            <div className="rounded-full bg-red-500 h-[40px] w-[40px] flex items-center justify-center">
              <a href="#">
                <img src={twiter} alt="Twitter" className="w-[20px] h-[20px]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-red-500 p-3 mt-8 mb-0">
        <div className="text-center text-white w-full mx-auto flex items-center md:justify-end justify-center ">
          Sitemap | Disclaimer | Privacy Policy
        </div>
      </div>
    </footer>
  );
};

export default Footer;
