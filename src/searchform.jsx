import React, { useRef } from "react";

function SearchForm() {
  const inputRef = useRef();

  const handleSearch = () => {
    alert(inputRef.current.value);
  };

  return (
    <div>
      <h2>Search</h2>
      <input ref={inputRef} />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchForm;