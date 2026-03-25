import React, { useRef, useState } from "react";

function StopTyping() {
  const [status, setStatus] = useState("");
  const timerRef = useRef(null);

  const handleChange = () => {
    setStatus("Typing...");

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setStatus("User stopped typing...");
    }, 2000);
  };

  return (
    <div>
      <h2>Stop Typing</h2>
      <input type="text" onChange={handleChange} />
      <p>{status}</p>
    </div>
  );
}

export default StopTyping;