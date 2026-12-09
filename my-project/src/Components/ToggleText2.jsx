
import React, { useState } from 'react';

function ToggleText2() {

  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {isVisible && <p>This is a secret message</p>}
    </div>
  );
}

export default ToggleText2;
