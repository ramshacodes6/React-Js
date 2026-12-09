import { useState } from "react";
import React from 'react'

function InputExample() {
    const [name ,SetName] = useState("");
  return (
    <div>
            <input type="text" placeholder="enter your name" value ={name} className="password" onChange={(e)=>SetName(e.target.value)} />
            <h2>Hello , {name}</h2>
    </div>
  )
}

export default InputExample