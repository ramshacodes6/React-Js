import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Navbar from './Components/navbar' 

import Home1 from './Components/home1'
import Welcome from './Components/welcome'
import Student from './Components/Student'
import Counter from './Components/Counter'
import Changename from './Components/changeName'

import Footer from './Components/footer'
import ToggleText from './Components/ToggleText'
import ShowHidePassword from './Components/ShowHidePassword'
import ToggleText2 from './Components/ToggleText2'
import LikeButton from './Components/LikeButton'
import InputExample from './Components/InputExample'
import Useeffect from './Components/useeffect'
import Timer from './Components/Timer'
import WindowWidthTracker from './Components/WindowWidthtracker'
import EventHandle from './Components/EventHandle'

import Home from './Components/Pagess/Home'
import Contact from './Components/Pagess/Home'
import About from './Components/Pagess/about'


function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
      </Routes>
    
      <Footer />

     </BrowserRouter>
    </>
  )
}

export default App;