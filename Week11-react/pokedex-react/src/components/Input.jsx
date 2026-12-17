import React from "react";

function Input(props) {
  function updateSearch(e) {
    console.log(e);
  }
  return (
    <form action="">
      <input type="text" placeholder="Enter Pokemon" />
      <button onClick={updateSearch}>Go</button>
    </form>
  );
}

export default Input;
