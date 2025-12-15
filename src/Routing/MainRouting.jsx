import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { product } from './data'
import Home from './Home'
import Dish from './Dish'
import Price from './Price'
import Details from './Details'
import Partner from '../partner/Partner'

const MainRouting = () => {
  return (
    <div>
      <BrowserRouter>
        {/* <div><Link to="/">HOME</Link></div> */}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/partner" element={<Partner />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default MainRouting
