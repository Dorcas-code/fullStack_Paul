import React from "react";

function input({ setText }) {
  function handleChange(e) {
    setText(e.target.value);
  }

  return <input type="text" onChange={handleChange} />;
  /* 
  ! onChange={handleChange(e)}, you’re trying to call the function immediately while rendering.
      handleChange just reference */
}

export default input;
