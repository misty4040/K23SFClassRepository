// import React, { useEffect, useState } from 'react'
// // catch 
// // netwrok issue,Internet issue,
// // link mistake orNY ITHER OTHER WILL GO TO THEN
// const HTTPReqComp2 = () => {
//     const [user,setUser] = useState([]);
//     const [resMess , setResmess]= useState('');
//     const [errMess ,setErrmess] = useState('');
//     const fetchData = ()=>{
//         fetch('https://dummyjson.com/users')
//         .then(res => res.json())
//         .then(data =>{
//             console.log(data.users)
//             setUser(data.users);
//         })
//       };

//       const postData = ()=>{
//         const newdata = {
//           userId : 400,
//           title : "React class"
//         } 
//         fetch('https://jsonplaceholder.typicode.com/posts',{
//           method : "POST",
//           headers : {"contentType":"application/json"},
//           body : JSON.stringify(newdata)
//         })
//         .then(res => 
//           {res.json},
//         )
//         .then(data => {
//           console.log(data);
//           setResmess("POST added syccesfully ");
//           setErrmess("");
//         })
//         .catch(()=>{
//           setErrmess("POST is bnot added....");
//           setResmess("");
//         })
//       }
   
//   return (
//     <div>
//       <button onClick={fetchData}>Fetch Data</button>
//       <button onClick={postData}>Post Data</button>
//       <ul>
//         {user.map((item) => {
//           return(
//             <li key={item.id}>
// Id:{item.id};
// First Name:{item.firstName};
// Last Name : {item.lastName};
// hair :{item.hair.color};
// address : {item.address.state};
//             </li>
            
//           )
//         })}
//       </ul>
//     </div>
//   )
// }

// export default HTTPReqComp2

import React, { useState } from "react";

const HttpDeleteExample = () => {
  const [msg, setMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const deleteData = () => {
    fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          setMsg("Data deleted successfully");
          setErrMsg("");
        } else {
          throw new Error("Delete failed");
        }
      })
      .catch(() => {
        setErrMsg("Unable to delete data...");
        setMsg("");
      });
  };

  return (
    <div>
      <button onClick={deleteData}>Delete Data</button>
      <h3 style={{ color: "green" }}>{msg}</h3>
      <h3 style={{ color: "red" }}>{errMsg}</h3>
    </div>
  );
};

export default HttpDeleteExample;
