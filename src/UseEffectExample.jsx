import React, {useState } from 'react'

// Component Life cycle

// initailization
// mounting
// updation
//  unmounting

// const UseEffectExample = () => { //uef

//     const [Like,setLike] = useState(0);
//     const [Value,setValue] = useState("react");

//     useEffect( () => {
//     console.log("this effect is mounted",Like);
//     return ()=>console.log("this effect is unmounted",Like);
//     },[Like]);
    

//     const changeLike = () => {
//         setLike(Like + 1);
//     };

//     const changeValue = () => {
//         setValue("java");
//     }

//   return (
//     <div>
//       <h1>Likes: {Like} and value : {Value}</h1>
//       <button onClick={changeLike}>Change Like</button>
//       <button onClick={changeValue}>Change Value</button>

//     </div>
//   )
// }


const UseEffectExample = () => { //uef

    const [pass,setPass] = useState(".....");
    const [text,setText] = useState("Show password");

    const showPass = () => {
        if (pass === ".....") {
            setPass("Misty");
            setText("Hide password");
          } else {
            setPass(".....");
            setText("Show password");
          }
    };

    return (    
        <div>
         <h2>{pass}</h2>
         <button onClick={showPass}>{text}</button>
        </div>
    );
};

export default UseEffectExample;


