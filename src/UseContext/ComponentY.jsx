import React, { useContext } from 'react'
import { snameContext, marksContext } from './ProviderComp'
const ComponentY = () => {
    const sname = useContext(snameContext);
    const marks = useContext(marksContext);

  return (
    <div>
      <h2>welcome to comp Y</h2>
      <h2>the name is {sname} and marks are {marks}</h2>
    </div>
  )
}

export default ComponentY
