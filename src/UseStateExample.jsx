import React, { useState } from "react";

// const UseStateExample = () => {
//     const [count,setCount] = useState(0);

//     const inc = () => {
//         setCount(count + 1);
//     };

//     const dec = () => {
//         setCount(count - 1);
//     };  

//     return (
//         <div>
//            <h1>Count: {count}</h1>
//            <button onClick={inc}>Increment</button>
//            <button onClick={dec}>Decrement</button>
//         </div>
//     );
// };

// export default UseStateExample; 



// const UseStateExample = () => {
   
//     const [Led,setLed] = useState({
//         brand: "Samsung",
//         color: "Black",
//         price: '25k'
//     })

//     const changeColor = () => {
//         setLed( {...Led, color: "White"} );
//     };  

//     return (
//         <div>
//            <h2>my led is of brand {Led.brand} and color is {Led.color} </h2>
//            <button onClick = {changeColor}>Change color</button>
//         </div>
//     );
// };



const UseStateExample = () => {
  const [colors, setColors] = useState(["Red", "Green", "Blue"]);

  const addColor = () => {
    setColors([...colors, "Yellow"]);
  };

  return (
    <div>
       <h2>the colors are:{colors}</h2>
      <button onClick={addColor}>Add New Color</button>
    </div>
  );
};


export default UseStateExample; 