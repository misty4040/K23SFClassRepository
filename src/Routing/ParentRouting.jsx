import React from 'react'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import DataFile from './DataFile'

import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
// BrowserRoter ,Routes ,Route
const ParentRouting = () => {

const aboutData = {
  compName : "Infyosys",
  locationComp : "Banglore",
  work : "Full Stack"
}

const NavigatePage = ()=>{
  const navigate = useNavigate();

  return(
    <div>
      <button onClick={()=>navigate(-1)}>Previous</button>
      <button onClick={()=>navigate(+1)}>Next</button>

    </div>
  )
}

  return (
    <div>

        <BrowserRouter>
       <div><Link to="/">Home</Link></div>
       <div><Link to="/dataFile?name=misty&regno=12322907">Data</Link></div>
       <div><Link to="/about" state={aboutData}>About</Link></div>
       <div><Link to="/contact?id=4">Contact</Link></div>
       {<NavigatePage/>}
        <Routes>
            <Route path ="/" element= {<Home/>}/>
            <Route path ="/about" element= {<About/>}/>
            <Route path ="/contact" element= {<Contact/>}/>
            <Route path ="/dataFile" element= {<DataFile/>}/>
        </Routes>

       </BrowserRouter>.

    </div>
  )
}

export default ParentRouting
