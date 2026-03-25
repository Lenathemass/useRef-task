import React, { useRef } from "react";

function ClickCounter() {
  const countRef = useRef(0);

  const handleClick = () => {
    countRef.current++;
    console.log("Count:", countRef.current);
  };

  return (
    <div>
      <h2>Click Counter</h2>
      <button onClick={handleClick}>Click</button>
    </div>
  );
}

export default ClickCounter;


