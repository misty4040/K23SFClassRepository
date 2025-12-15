import React from "react";
import { product } from "./data";

const Price = () => {
  return (
    <div>
      <h2>Price List</h2>
      {product.map((item) => (
        <h3 key={item.id}>₹ {item.price}</h3>
      ))}
    </div>
  );
};

export default Price;