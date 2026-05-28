import React from "react";
import { HING } from "./utils/constants";
import Card from "./Card";

function Hing() {
  return (
    <>
      <div>
        <img src="./assets/hing/catch-hing-banner.png" alt="Hing banner" />
      </div>
      <div className="min-h-screen bg-gray-100 p-6 flex flex-wrap gap-6 justify-center">
        {HING.map((product, index) => (
          <Card key={product.id} product={product} index={index} />
        ))}
      </div>
    </>
  );
}

export default Hing;
