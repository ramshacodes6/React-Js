import React, { useState } from 'react'

function ShowHidePassword() {
 const [show, setShow] = useState(false);

 function Show (){
    setShow (true)
 }

 function Hide (){
    setShow (false)
 }

  return (
    <div>
        <h2>Show Hide Password</h2>
        <input  className="password" type={show? "text":"password"}></input>
        <button className="showBtn" onClick={Show}> Show</button>
        <button className="hideBtn"onClick={Hide}> Hide </button>


    </div>
  )
}

export default ShowHidePassword