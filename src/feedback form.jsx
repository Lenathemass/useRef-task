import React, { useRef } from "react";

function FeedbackForm() {
  const nameRef = useRef();
  const msgRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(nameRef.current.value);
    console.log(msgRef.current.value);

    nameRef.current.value = "";
    msgRef.current.value = "";
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Feedback</h2>
      <input ref={nameRef} placeholder="Name" />
      <br />
      <textarea ref={msgRef} placeholder="Message"></textarea>
      <br />
      <button>Submit</button>
    </form>
  );
}

export default FeedbackForm;