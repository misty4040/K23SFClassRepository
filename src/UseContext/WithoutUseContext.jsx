import React, { useState } from 'react'



const WithoutUseContext = () => {

    const [subject,setSubject] = useState("Maths");

  return (
    <div>
      <h2>This is First Component</h2>
      <ComponentA subject = {subject}/>
    </div>
  )
}

const ComponentA = ({subject}) => {

    return (
        <div>
            <h3>This is Component A</h3>
            <ComponentB subject={subject}/>
        </div>
    );
}

const ComponentB = ({subject}) => {

    return (
        <div>
            <h3>This is Component B and receiving the prop from component A</h3>
            <h2>im studying teh subject:{subject}</h2>
           
        </div>
    );
}   

export default WithoutUseContext
