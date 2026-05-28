import React, { useState, useEffect } from "react";

const RecipeCard = ({ image, title, time, onViewRecipe, onShare }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover transition-transform duration-300 ease-in-out hover:scale-110"
      />
      <div className="p-4">
        <p className="text-sm text-gray-500">{time} Mins</p>
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={onViewRecipe}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 flex items-center mr-2"
          >
            View Recipe →
          </button>
          <button
            onClick={onShare}
            className=" text-red-500 px-4 py-2 rounded hover:bg-red-600 flex items-center border border-red-500"
          >
            Share On
          </button>
        </div>
      </div>
    </div>
  );
};

const PopularRecipes = () => {
  const recipes = [
    {
      image: "/assets/recipies/popular/adrakrasam.png",
      title: "Methi Matar Malai",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/gudsaljam.png",
      title: "Paneer Kali Mirch",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/haldikisabji.png",
      title: "Matar Ka Nimona",
      time: 20,
    },
    {
      image: "/assets/recipies/popular/Makai-Palak.png",
      title: "Gud Shaljam Ki Sabji",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/makkamoli.png",
      title: "Methi Matar Malai",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/Matar-Makhana-Malai.png",
      title: "Paneer Kali Mirch",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/matarkanimona.jpg",
      title: "Matar Ka Nimona",
      time: 20,
    },
    {
      image: "/assets/recipies/popular/Methi-Matar-Malia.png",
      title: "Gud Shaljam Ki Sabji",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/Methi-Matar-Malia.png",
      title: "Methi Matar Malai",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/methimalai.png",
      title: "Paneer Kali Mirch",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/palak-lehsuni.png",
      title: "Matar Ka Nimona",
      time: 20,
    },
    {
      image: "/assets/recipies/popular/Paneer-Kali-Mirch.png",
      title: "Gud Shaljam Ki Sabji",
      time: 10,
    },
    {
      image: "/assets/recipies/popular/sarsokekebab.png",
      title: "Matar Ka Nimona",
      time: 20,
    },
    {
      image: "../../../public/assets/recipies/popular/Paneer-makhani.png",
      title: "Gud Shaljam Ki Sabji",
      time: 10,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === recipes.length - 1 ? 0 : prevIndex + 1,
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [recipes.length]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? recipes.length - 1 : prevIndex - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === recipes.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const itemsPerPage = window.innerWidth < 768 ? 1 : 4;

  const visibleRecipes = Array.from(
    { length: itemsPerPage },
    (_, i) => recipes[(currentIndex + i) % recipes.length],
  );

  return (
    <div className="container mx-auto p-10 mb-4">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 text-center sm:text-left">
        <div className="flex flex-col">
          <h2 className="text-xl font-normal sm:text-left sm:whitespace-nowrap">
            Popular Recipes
          </h2>
          <p className="text-sm font-light sm:hidden mt-2">
            Uncover delicious recipes that our community loves the most, from
            comforting classics to exciting new flavors.
          </p>
        </div>

        {window.innerWidth >= 768 && (
          <a href="#" className="text-red-500 hover:text-red-600 font-medium">
            View All →
          </a>
        )}
      </div>
      {window.innerWidth >= 768 && (
        <button
          onClick={() =>
            setCurrentIndex((prevIndex) =>
              prevIndex === 0 ? recipes.length - 1 : prevIndex - 1,
            )
          }
          className="absolute left-2 p-2 bg-white border border-gray-300 rounded-full shadow-md hover:bg-red-500 hover:text-white flex items-center justify-center w-12 h-12 mt-[80px]"
        >
          &#8592;
        </button>
      )}

      <div className="relative flex items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mx-auto w-full">
          {visibleRecipes.map((recipe, index) => (
            <RecipeCard
              key={index}
              image={recipe.image}
              title={recipe.title}
              time={recipe.time}
              onViewRecipe={() => alert(`Viewing recipe for ${recipe.title}`)}
              onShare={() => alert(`Sharing recipe for ${recipe.title}`)}
            />
          ))}
        </div>
      </div>
      {window.innerWidth >= 768 && (
        <button
          onClick={handleNext}
          className="absolute right-2 p-2 bg-white border border-gray-300 rounded-full shadow-md hover:bg-red-500 hover:text-white flex items-center justify-center w-12 h-12 mt-[-255px]"
        >
          &#8594;
        </button>
      )}
    </div>
  );
};

export default PopularRecipes;
