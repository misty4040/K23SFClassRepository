import React, { useState } from 'react'

const UseStateControlledComponent = () => {

    const [first,setFirst] = useState('');
    const [last,setLast] = useState('');
     const [review,setReview] = useState('');

    const handleSubmit = (e)=>{
        alert(`welcome: ${first} ${last} and ${review}`)
        e.preventDefault();
    }

    const firstn = (e)=>{
        setFirst(e.target.value);
    }
    const lastn = (e)=>{
        setLast(e.target.value);
    }
    const rev = (e)=>{
        setReview(e.target.value);
    }

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        First Name: <input type="text" name=" " className='border-2 border-solid border-black' onChange={firstn} value={first} /><br />
        Last Name: <input type="text" name="" id="" className='border-2 border-solid border-black' onChange={lastn} value={last} /><br />
        Review: <textarea name="" id="" className='border-2 border-solid border-black' onChange={rev} value={review}></textarea>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default UseStateControlledComponent
