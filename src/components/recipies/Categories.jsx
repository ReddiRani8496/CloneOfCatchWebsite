import React, { useState, useEffect } from "react";

const categories = [
  {
    id: 1,
    name: "Hing",
    image: "/assets/recipies/Hing.png",
  },
  {
    id: 2,
    name: "Single Spices",
    image: "/assets/recipies/Turmeric-Powder.png",
  },
  {
    id: 3,
    name: "Whole Spices",
    image: "/assets/recipies/Jeera-Whole1.png",
  },
  {
    id: 4,
    name: "Grinders",
    image: "/assets/recipies/Black-Salt-Grinder.png",
  },
];

const Carousel = () => {
  const [startIndex, setStartIndex] = useState(0);

  const itemsPerPage = window.innerWidth < 768 ? 1 : 4;

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prevIndex) => (prevIndex + 1) % categories.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const visibleCategories = [
    ...categories.slice(startIndex, startIndex + itemsPerPage),
    ...categories.slice(
      0,
      Math.max(0, startIndex + itemsPerPage - categories.length),
    ),
  ];

  const handleNext = () => {
    setStartIndex((prevIndex) => (prevIndex + 1) % categories.length);
  };

  const handlePrev = () => {
    setStartIndex((prevIndex) =>
      prevIndex === 0 ? categories.length - 1 : prevIndex - 1,
    );
  };

  const isMobileView = window.innerWidth < 768;

  return (
    <div className="relative bg-white py-8">
      <h2 className="text-center text-2xl font-bold mb-6">Categories</h2>

      <div className="flex items-center justify-center space-x-4">
        {/* Conditionally render buttons only for non-mobile views */}
        {!isMobileView && (
          <button
            onClick={handlePrev}
            className="p-2 bg-white border border-gray-300 rounded-full shadow-md hover:bg-red-500 hover:text-white flex items-center justify-center w-15 h-15"
          >
            <span className="text-xl">&#8592;</span>
          </button>
        )}

        <div className="flex space-x-6">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="w-[280px] h-64 flex flex-col items-center bg-gray-100 rounded-lg shadow-md"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-50 h-36 object-contain mt-4"
              />
              <h3 className="text-lg font-medium mt-4">{category.name}</h3>
            </div>
          ))}
        </div>

        {!isMobileView && (
          <button
            onClick={handleNext}
            className="p-2 bg-white border border-gray-300 rounded-full shadow-md hover:bg-red-500 hover:text-white flex items-center justify-center w-15 h-15"
          >
            <span className="text-xl">&#8594;</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Carousel;
