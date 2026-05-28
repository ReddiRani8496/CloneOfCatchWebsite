import React from "react";

const Card = ({ product, index }) => {
  const isOdd = index % 2 === 0;

  return (
    <div
      className={`flex flex-col lg:flex-row ${
        isOdd ? "lg:flex-row" : "lg:flex-row-reverse"
      } items-center ${isOdd ? "bg-gray-100" : "bg-white"} py-8 px-6`}
    >
      <div className="flex-shrink-0">
        <img
          src={product.image}
          alt={product.title}
          className="w-[500px] h-auto rounded-lg"
        />
      </div>
      <div className="lg:ml-8 lg:mr-8 mt-4 lg:mt-0 flex-grow">
        <h2 className="text-2xl font-bold text-gray-800">{product.title}</h2>
        <p className="text-gray-600 mt-4 text-sm leading-relaxed">
          {product.description}
        </p>
        <div className="mt-6">
          <h3 className="font-semibold text-gray-800">Available Sizes:</h3>
          <p className="text-gray-600 mt-2">{product.sizes.join(" | ")}</p>
        </div>
        <div className="mt-6 flex space-x-4">
          <button className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
            Order Online
          </button>
          <button className="border px-4 py-2 rounded hover:bg-gray-100">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
