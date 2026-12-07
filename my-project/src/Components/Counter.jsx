import { useState } from "react";

function Counter (){
    const [ count , setCount ] = useState(0);

    function increase () {
        setCount(count+1);
    }
    function decrease () {
        setCount(count - 1);
    }


    return (
        <div>
            <h2>Count : {count} </h2>
            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
            <button onClick={()=>setCount(0)}>Reset</button>
        </div>
    )
}

export default Counter