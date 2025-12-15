import React, { useReducer } from "react";

// const UseReducerExample = () => {
//   const initialCountState = { count: 0 };
//   const initialDiscountState = "";

//   // Cart Reducer
//   const reducerCount = (state, action) => {
//     switch (action.type) {
//       case "addcart":
//         return { count: state.count + 1 };
//       case "removecart":
//         return { count: Math.max(0, state.count - 1) };
//       case "resetcart":
//         return initialCountState;
//       default:
//         return state;
//     }
//   };

//   // Discount Reducer
//   const reducerDiscount = (state, action) => {
//     switch (action.type) {
//       case "applyDiscount":
//         return "Applied";
//       case "removeDiscount":
//         return "Not applied";
//       default:
//         return state;
//     }
//   };


//   const [countState, dispatch] = useReducer(reducerCount, initialCountState);
//   const [discountState, discountDispatch] = useReducer(
//     reducerDiscount,
//     initialDiscountState
//   );

//   return (
//     <div>
//       <h1>Cart Count: {countState.count}</h1>
//       <h2>Discount: {discountState}</h2>

//       <button onClick={() => dispatch({ type: "addcart" })}>
//         Add to Cart
//       </button>

//       <button onClick={() => dispatch({ type: "removecart" })}>
//         Remove from Cart
//       </button>

//       <button onClick={() => dispatch({ type: "resetcart" })}>
//         Reset Cart
//       </button>

//       <hr />

//       <button onClick={() => discountDispatch({ type: "applyDiscount" })}>
//         Apply Discount
//       </button>

//       <button onClick={() => discountDispatch({ type: "removeDiscount" })}>
//         Remove Discount
//       </button>
//     </div>
//   );
// };

const UseReducerExample  =() =>{
    const initialDiscountState = "";

    // Discount Reducer
    const reducerDiscount = (state, action) => {
        switch(action.type){
            case "apply":
                return "Applied";
            case "remove":
                return "Not Applied";
            default:
                return state;
        }
    };
    
    const [discountState ,discountDispatch] = useReducer(reducerDiscount , initialDiscountState);
 
    return(
        <div>
            <h2>Discount : {discountState}</h2>

            <button onClick={()=>{
                discountDispatch({type: "apply"})
            }}>Apply</button>

            <button onClick={
                ()=>{
                    discountDispatch({type: "remove"})
                }
            }>Remove Apply</button>
        </div>
    )
}


export default UseReducerExample;