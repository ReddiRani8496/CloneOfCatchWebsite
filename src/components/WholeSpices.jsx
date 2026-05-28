import React from "react";
import { WHOLESPICES } from "./utils/constants";
import Card from "./Card";

function WholeSpices() {
  return (
    <>
      <div>
        <img
          src="./assets/whole/Whole-Spices-banner.png"
          alt="whole spices banner"
        />
      </div>
      <div className="min-h-screen bg-gray-100 p-6 flex flex-wrap gap-6 justify-center">
        {WHOLESPICES.map((product, index) => (
          <Card key={product.id} product={product} index={index} />
        ))}
      </div>
    </>
  );
}

export default WholeSpices;
