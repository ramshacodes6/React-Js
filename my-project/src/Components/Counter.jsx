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
            <button className=
            "Btn"  onClick={increase}>Increase</button>
            <button className=
            "Btn"  onClick={decrease}>Decrease</button>
            <button className=
            "Btn"  onClick={()=>setCount(0)}>Reset</button>
        </div>
    )
}

export default Counter