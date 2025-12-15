import React from "react";
import { Link } from "react-router-dom";
import { product } from "./data";

const Home = () => {
  return (
    <div>
     

      {product.map((item) => (
        <div key={item.id}>
          <span>DISH: {item.dish} </span> <br />
          <span >PRICE: ₹{item.price} </span> <br />

          <Link to={`/details/${item.id}`}>
          <button>View Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Home;