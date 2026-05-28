import React from "react";
import { PRODUCTS } from "./utils/constants";
import Card from "./Card";

function SingleSpices() {
  return (
    <>
      <div>
        <img src="./assets/single/Catch-Single-Spices-Banner.webp" />
      </div>
      <div className="min-h-screen bg-gray-100 p-6 flex flex-wrap gap-6 justify-center">
        {PRODUCTS.map((product, index) => (
          <Card key={product.id} product={product} index={index} />
        ))}
      </div>
    </>
  );
}

export default SingleSpices;
