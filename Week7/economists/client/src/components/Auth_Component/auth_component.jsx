import React from "react";

/* 
    ? Use rfc
    *merges export with the name of the function*/
function Auth_Component() {
  return (
    <form>
      <label for="email">Email: </label>
      <input type="email" id="email" name="email" />
      <br />
      <label for="pwd">Password: </label>
      <input type="password" id="pwd" name="pwd" minlength="8" />
      <br /> <br />
      <input type="submit" />
    </form>
  );
}
export default Auth_Component;
