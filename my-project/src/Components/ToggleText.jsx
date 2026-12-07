import React, { useState } from 'react'

 function ToggleText() {

    const [text , setText ] = useState("Hello");


    function ChangeText(){
        if (text==="Hello")
            {
            setText("Bye");
            }
        else 
            {
                setText("Hello");
            }    
    }
  return (
    <>

    <h1>{text}</h1>
    <button className = "Btn" onClick={ChangeText}>Chang Text</button>
    </>

)
}
export default ToggleText;
