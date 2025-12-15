import React from "react";
import { product } from "./data";

const Dish = () => {
  return (
    <div>
      <h2>Dish List</h2>
      {product.map((item) => (
        <h3 key={item.id}>{item.dish}</h3>
      ))}
    </div>
  );
};

export default Dish;