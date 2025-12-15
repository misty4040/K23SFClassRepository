import React from "react";
import { useParams } from "react-router-dom";
import { product } from "./data";

const Details = () => {
  
  return (
    <div>
      <h2>Product Details</h2>
      <h3>ID: {item.id}</h3>
      <h3>Dish: {item.dish}</h3>
      <h3>Price: ₹ {item.price}</h3>
    </div>
  );
};

export default Details;