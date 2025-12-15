import React, { useState } from 'react'
import ComponentX from './ComponentX'



export const snameContext = React.createContext();
export const marksContext = React.createContext();

const ProviderComp = () => {
    const [sname,setSname] = useState("misty");
    const [marks,setMarks] = useState(95);
  return (
    <div>
      <snameContext.Provider value={sname}>
        <marksContext.Provider value={marks}>
            <ComponentX />
        </marksContext.Provider>
      </snameContext.Provider>
      </div>
  )
}

export default ProviderComp
