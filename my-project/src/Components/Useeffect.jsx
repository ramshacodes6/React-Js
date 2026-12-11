import { useEffect, useState } from "react";
import React from 'react'

function UseEffect() {
    const [numbers , setNumbers] = useState(0)
    function Increase (){
        setNumbers(numbers+1)
    }

    useEffect(() => {
        document.title = `numbers: ${numbers}`
        console.log("component Re-rendered ! ")
    } )
  return (
    <div>
        <h2>Number : {numbers}</h2>
        <button onClick={Increase} className="Btn">Increase number</button>
    </div>
  )
}

export default UseEffect