import React from "react";
import { GRAVIES } from "./utils/constants";
import Card from "./Card";

function Gravies() {
  return (
    <>
      <div>
        <img src="./assets/gravies/Gravy-Banner.png" alt="Hing banner" />
      </div>
      <div className="min-h-screen bg-gray-100 p-6 flex flex-wrap gap-6 justify-center">
        {GRAVIES.map((product, index) => (
          <Card key={product.id} product={product} index={index} />
        ))}
      </div>
    </>
  );
}

export default Gravies;
