import React from 'react'
import Changename from '../changeName';
import Counter from '../Counter';
import EventHandle from '../EventHandle';
import Home1 from '../home1';
import InputExample from '../InputExample';
import LikeButton from '../LikeButton';
import Navbar from '../navbar';
import ShowHidePassword from '../ShowHidePassword';
import Student from '../Student';
import Timer from '../Timer';
import ToggleText from '../ToggleText';
import ToggleText2 from '../ToggleText2';
import UseEffect from '../useeffect';
import WindowSizeTracker from '../WindowWidthtracker';
import Welcome from '../welcome';

function Home() {
  return(
    <>
    <h1>Welcome to Home Page</h1>
    <Navbar />
    <Welcome />
    <Changename />
    <Counter />
    <EventHandle />
    <Home1 />
    <InputExample />
    <LikeButton />
    <ShowHidePassword />
    <Student />
    <Timer />
    <ToggleText />
    <ToggleText2 />
    <UseEffect />
    <WindowSizeTracker />

    </>
  ) 



  
}

export default Home;
