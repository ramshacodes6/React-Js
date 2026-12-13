import React from "react";
function EventHandle() {

  function handleClick(name) {
    alert("Hello " + name);
  }

  return (
    <div>
      <button onClick={() => handleClick("Ramsha")}>
        Click Me
      </button>
    </div>
  );
}

export default EventHandle;
