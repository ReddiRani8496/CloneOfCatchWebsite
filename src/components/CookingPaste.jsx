import React from "react";
import { COOKINGPASTE } from "./utils/constants";
import Card from "./Card";

function CookingPaste() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-wrap gap-6 justify-center">
      {COOKINGPASTE.map((product, index) => (
        <Card key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}

export default CookingPaste;
