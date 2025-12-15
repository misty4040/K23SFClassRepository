import React from 'react'
import { useLocation } from 'react-router-dom'

const About = () => {

  const loc = useLocation();
  const {compName ,locationComp,work} = loc.state || {};

  return (
    <div>
      <h2>This is an ABOUT page</h2>
      <p>Company Name : {compName}</p>
      <p>Location : {locationComp}</p>
      <p>Work : {work}</p>
    </div>
  )
}

export default About
