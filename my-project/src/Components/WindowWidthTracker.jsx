import { useEffect, useState } from "react";
import React from 'react'

function WindowWidthTracker() {
    const [width , setWidth ] = useState(window.innerWidth)
    

  return (
    <div>
<h4>Window Size Tracker</h4>
<p>current Width - {width}px</p>
    </div>
  )
}

export default WindowWidthTracker