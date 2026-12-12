
import { useState, useEffect } from "react";

function Timer() {

  const [count, setCount] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log(" Timer cleared ")
    };

  }, []);

  return (
    <div>
      <h1>Timer: {count} seconds</h1>
    </div>
  );
}

export default Timer;
