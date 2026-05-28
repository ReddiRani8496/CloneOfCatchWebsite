import React, { useState, useEffect } from "react";

const cuisines = [
  {
    name: "North Indian",
    imgSrc: "/assets/recipies/favourite/North.png",
  },
  {
    name: "South Indian",
    imgSrc: "/assets/recipies/favourite/South-Indian.png",
  },
  {
    name: "Italian",
    imgSrc: "/assets/recipies/favourite/paneer_masala.png",
  },
  {
    name: "Gravies",
    imgSrc: "/assets/recipies/favourite/Continental.png",
  },
  {
    name: "Bengali",
    imgSrc: "/assets/recipies/favourite/Bengali.png",
  },
];

const CuisineGrid = () => {
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobileView) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % cuisines.length);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isMobileView]);

  if (isMobileView) {
    const cuisine = cuisines[currentIndex];
    return (
      <div className="p-6 bg-gray-100">
        <h1 className="text-center text-2xl font-bold mb-6">
          Your Favourite Cuisines
        </h1>
        <div className="relative group overflow-hidden rounded-lg shadow-lg w-full h-[250px] mx-auto">
          <img
            src={cuisine.imgSrc}
            alt={cuisine.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-lg font-semibold">
              {cuisine.name}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100">
      <h1 className="text-center text-2xl font-bold mb-6">
        Your Favourite Cuisines
      </h1>
      <div className="flex justify-between">
        <div className="flex flex-col gap-6">
          {cuisines.slice(0, 2).map((cuisine, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg w-[350px] h-[250px]"
            >
              <img
                src={cuisine.imgSrc}
                alt={cuisine.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg font-semibold">
                  {cuisine.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative group overflow-hidden rounded-lg shadow-lg w-[600px] h-[530px]">
          <img
            src={cuisines[2].imgSrc}
            alt={cuisines[2].name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-lg font-semibold">
              {cuisines[2].name}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {cuisines.slice(3).map((cuisine, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg w-[350px] h-[250px]"
            >
              <img
                src={cuisine.imgSrc}
                alt={cuisine.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg font-semibold">
                  {cuisine.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CuisineGrid;
