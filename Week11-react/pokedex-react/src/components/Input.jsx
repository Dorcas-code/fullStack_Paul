import React from "react";

function Input(props) {
  function updateSearch(e) {
    props.setSearch(e.target.previousSibling.value);
    e.target.previousSibling.value = "";
    /* //? to get the value inside the input */
  }
  return (
    <form action="">
      <input type="text" placeholder="Enter Pokemon" />
      <button type="button" onClick={updateSearch}>
        Go
      </button>
    </form>
  );
}

export default Input;
