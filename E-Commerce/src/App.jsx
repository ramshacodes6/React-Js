import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Navbar'
import HomePage from './Pages/HomePage'
import Shop from './Pages/Shop'
import Contact from './Pages/Contact'
import AboutUs from './Pages/AboutUs'
import Categories from './Pages/Categories';

function App() {
  return (
    <div>
    
      <Navbar />
      
      <Routes>
        <Route path="/" element = {<HomePage />} />
        <Route path="/shop" element = {<Shop />} />
        <Route path="/categories" element= { <Categories />} />
        <Route path="/contact" element = {<Contact />} />
        <Route path="/about" element = {<AboutUs />} />
        {/* <Route path="/cart" element = {<Cart />} /> */}
        {/* <Route path="/login" element = {<Login />} /> */}
      </Routes>
    
      


    </div>
  )
}

export default App