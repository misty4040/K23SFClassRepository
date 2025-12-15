import React, { useState } from 'react'

const Q1 = () => {

    const [value,setvalue] = useState(false);
const Toggle = ()=>{
    setvalue(!value)
}

  return (
    <div>
      <h3>{!value?"ON":"OFF"}</h3>
      <button onClick={Toggle}>{value?"ON":"OFF"}</button>
    </div>
  )
}

export default Q1;
