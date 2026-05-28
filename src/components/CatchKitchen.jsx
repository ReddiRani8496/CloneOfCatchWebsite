import React, { useState, useEffect } from "react";
import sabji from "../assets/kitchen/mqdefault-1.jpg";
import paneer from "../assets/kitchen/mqdefault-2.jpg";
import palak from "../assets/kitchen/mqdefault-3.jpg";
import momos from "../assets/kitchen/mqdefault-4.jpg";
import vegetable from "../assets/kitchen/mqdefault-5.jpg";
import shahiPaneer from "../assets/kitchen/mqdefault-6.jpg";
import sambarRice from "../assets/kitchen/mqdefault-7.jpg";
import chilliPav from "../assets/kitchen/mqdefault-8.jpg";
import labra from "../assets/kitchen/mqdefault-9.jpg";
import sandwich from "../assets/kitchen/mqdefault-10.jpg";
import chatPate from "../assets/kitchen/mqdefault-11.jpg";
import chole from "../assets/kitchen/mqdefault.jpg";

const CatchKitchen = () => {
  const recipies = [
    { icon: sabji, title: "Mathura walli sabji" },
    { icon: paneer, title: "Paneer Bhurji" },
    { icon: palak, title: "Palak Patta Chat" },
    { icon: momos, title: "Momos" },
    { icon: vegetable, title: "Vegetable Rice" },
    { icon: shahiPaneer, title: "Shahi Paneer" },
    { icon: sambarRice, title: "Sambhar Rice" },
    { icon: chilliPav, title: "Masala Cheese Chilli Pav" },
    { icon: labra, title: "Labra" },
    { icon: sandwich, title: "Kulcha Open Sandwich" },
    { icon: chatPate, title: "Chat Pate Lasun" },
    { icon: chole, title: "Amritsari Chole" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsPerPage = window.innerWidth < 768 ? 1 : 4;

  const totalSlides = recipies.length - itemsPerPage + 1;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const currentrecipies = recipies.slice(
    currentIndex,
    currentIndex + itemsPerPage
  );

  return (
    <div className="flex flex-col items-center bg-gray-100 py-10">
      <h1 className="text-3xl font-bold mb-6">Catch Kitchen</h1>
      <div className="w-full max-w-8xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {currentrecipies.map((image, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-2 rounded-lg "
            >
              <img
                src={image.icon}
                alt={image.title}
                className="w-full h-60 object-cover rounded-md"
              />
              <h3 className="text-lg font-semibold mt-2">{image.title}</h3>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          <button className="px-6 py-2 bg-white text-red-600 border border-red-600 rounded-3xl hover:bg-red-600 hover:text-white text-center">
            View All
          </button>
        </div>
      </div>
    </div>
  );
};

export default CatchKitchen;
