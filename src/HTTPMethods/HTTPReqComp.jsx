import React, { useEffect } from 'react'
import { useState } from 'react';
// json place holder
const HTTPReqComp = () => {
    const [posts,setPosts] = useState([]);
useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(data => {
        console.log(data);
        setPosts(data);
    })
},[]);
    
  return (
    <div>
      <ul>
       { posts.map((item)=>{
            return (
            <li key ={item.id}>
                Id : {item.id} <br />
                Title: {item.title} <br />
                UserId: {item.userId} 
            </li>
            )
        })}

      </ul>
    </div>
  )
}

export default HTTPReqComp
