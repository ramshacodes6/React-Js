import { useState } from "react";
import React from 'react'

function LikeButton() {
    const [liked ,SetLiked] = useState(false)
    // function liked(){
    //     SetLiked(!liked)}

    
  return (
    <div>
        <button className="Btn" onClick={()=>SetLiked(!liked)}>
            {liked? "❤️Liked":"🤍Like"}
        </button>
    </div>
  )
}

export default LikeButton