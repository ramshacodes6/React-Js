import React from 'react'
import Navbar from './Components/navbar' 

import Home from './Components/home'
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
import Timer from './Components/timer'
import WindowWidthTracker from './Components/WindowWidthtracker'
import EventHandle from './Components/EventHandle'
import { BrowserRouter } from 'react-router'
import Home1 from './Components/Pagess/home1'


function App() {
  return (
    <>
    <BrowserRouter>
    <Home1 />
      <Welcome name = "Ramsha " />
            <Useeffect />
            <Timer />
<WindowWidthTracker />
      <ToggleText2 />
      <LikeButton />
      <EventHandle />
      <Navbar />
      <ShowHidePassword />
      <Home />
      <Counter />
      <InputExample />
      <Student 
            name = "Aaliya"
              age = {19}
              course = "BCA"
              Id = {45}
       />
       {/* <Student
        name="Ayesha"
        age={21}
        course="MCA"
        Id={48}
      /> */}
        <ToggleText />
        <Changename />
      <Footer />

     </BrowserRouter>
    </>
  )
}

export default App;