import React, { useState, useEffect } from "react";
import hing from "../assets/Catch-Hing.webp";
import sprinklers from "../assets/Catch-Sprinklers.webp";
import wholeSpices from "../assets/Catch-Whole-Spices.webp";
import mixedSpices from "../assets/Catch-Mixed-Spices.webp";
import grinders from "../assets/Catch-Grinders.webp";
import cookingPastes from "../assets/Catch-Cooking-Pastes.webp";
import nuts from "../assets/Catch-Not-Just-Nuts.webp";
import singleSpices from "../assets/Catch-Single-Spices.webp";

const products = [
  {
    id: 1,
    title: "Hing (Asafoetida)",
    description:
      "Hing (Asafoetida) is widely used in cooking across India for its aroma and medicinal properties such as soothing stomach ailments, most importantly for better digestion for all. Counted among one of the top spice brands in India, Catch Hing allows you to make your food tasty and healthy, making it a must-have for your kitchen.",
    image: hing,
  },
  {
    id: 2,
    title: "Sprinklers",
    description:
      "Catch pepper and salt marked its debut in the table top dispenser category in the year 1987. The product was launched as a response to the then common grievance of table salt becoming soggy during monsoons, leading to clogged salt dispensers. Catch, a top masala brand in India, has continued its market leadership in this category and has now expanded its range of innovative and highly convenient condiment dispensers that turn every dish into a treat.",
    image: sprinklers,
  },
  {
    id: 3,
    title: "Nuts",
    description:
      "Not Just Nuts is Catch Foods’ entry into the space of healthy snacking. Not Just Nuts is a range of products which is aimed at tackling your in-between-meals hunger. These products are not just delicious but also come with the following benefits - Gluten-free, Natural ingredients and preservative-free, Protein-rich.",
    image: nuts,
  },
  {
    id: 4,
    title: "Whole Spices",
    description:
      "Catch Whole spices give you the best of taste, flavour and aroma as they are sourced from the prime spice growing regions. Whole spices do not go through the grounding process and retain most of their original qualities, they are cleaned using stringent processes to make them free from impurities. With this, we ensure that you receive only the best quality spices in India, guaranteed not only to be pure but also to delight your palate with their taste and aroma.",
    image: wholeSpices,
  },
  {
    id: 5,
    title: "Grinders",
    description:
      "Presenting the first in class Ceramic Spice Grinder Heads by the best spice brand, Catch. Freshly ground seasoning imparts an explosion of flavors to every dish. Use different variants of Catch grinders to add suitable flavors to your dishes to delight your family and friends.. Kyunki khana sirf khana nahi hota. Catch Grinders come with special ceramic grind heads which ensure uniform & smooth grinding, focused flow & no plastic chipping.",
    image: grinders,
  },
  {
    id: 6,
    title: "Single/Straight Spices",
    description:
      "Indian cuisines are well-known across the world for their rich flavor, aroma, variety and taste. The spices that give these dishes their rich flavor and aroma have been an integral part of Indian culinary for ages. Moreover, most of the spices are known to hold medicinal and therapeutic properties. All these factors make Straight Spices from Catch Foods an integral part of daily Indian cooking. These spices are made from high quality raw materials, ground to perfection using LTG technology that brings the right flavor, color, and aroma to a variety of dishes.",
    image: singleSpices,
  },
  {
    id: 7,
    title: "Cooking Pastes",
    description:
      "Ginger, Garlic, and Tamarind are all key ingredients in Indian food, especially gravies. While they are readily available in most regions of the country, they require a high degree of processing (peeling, cutting, grating etc.) before they are ready to put into the pan for cooking. Introducing, Catch Cooking Pastes from the top spice brand in India, aimed at cutting down your cooking preparation time drastically. The range of pastes is thick, grainy and natural and will add the desired flavor and texture to your host of gravies and other dishes.",
    image: cookingPastes,
  },
  {
    id: 8,
    title: "Mixed Spices",
    description:
      "Catch’s Mixed Spices are made with high quality whole spices, ground and blended together to perfection, to yield an exciting and aromatic mix which brings the right flavor, color and taste to a variety of dishes. This Indian culinary practice of preparing a blend of spices dates back to ancient times; keeping the tradition alive – Blends by Catch Foods offers a range of mixed spices for the varied and rich Indian delicacies.",
    image: mixedSpices,
  },
];

const ProductShowcaseCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === products.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentIndex, products.length]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? products.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === products.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="bg-gray-100 py-12 px-4 flex justify-center items-center">
      <div className="relative w-full max-w-7xl group">
        <button
          onClick={handlePrev}
          className="absolute left-[-68px] top-1/2 transform -translate-y-1/2 bg-red-500 text-white w-12 h-12 flex justify-center items-center rounded-full opacity-0 group-hover:opacity-100 transition duration-300"
        >
          &#8249;
        </button>

        <div className="flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 relative">
            <img
              src={products[currentIndex].image}
              alt={products[currentIndex].title}
              className="w-full h-auto"
            />
          </div>

          <div className="w-full md:w-1/2 p-8 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800">
              {products[currentIndex].title}
            </h2>
            <p className="text-gray-600 mt-4 leading-relaxed">
              {products[currentIndex].description}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-[#b8a064] text-white py-3 px-8 rounded-md hover:bg-[#ed1c24] transition">
                Order Online
              </button>
              <button className="border border-[#ed1c24] text-[#ed1c24] py-3 px-8 rounded-lg hover:bg-gray-500 hover:border-none hover:text-white transition">
                View Details
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleNext}
          className="absolute right-[-60px] top-1/2 transform -translate-y-1/2 bg-red-500 text-white w-12 h-12 flex justify-center items-center rounded-full opacity-0 group-hover:opacity-100 transition duration-300"
        >
          &#8250;
        </button>
      </div>
    </div>
  );
};

export default ProductShowcaseCarousel;
