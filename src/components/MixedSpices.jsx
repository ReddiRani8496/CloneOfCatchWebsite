import React from "react";
import { MIXEDSPICES } from "./utils/constants";
import Card from "./Card";

function MixedSpices() {
  return (
    <>
      <div>
        <img
          src="./assets/mixed/Mixed-Spices-Banner.webp"
          alt="Mixed spices banner"
        />
      </div>
      <div className="min-h-screen bg-gray-100 p-6 flex flex-wrap gap-6 justify-center">
        {MIXEDSPICES.map((product, index) => (
          <Card key={product.id} product={product} index={index} />
        ))}
      </div>
    </>
  );
}

export default MixedSpices;
