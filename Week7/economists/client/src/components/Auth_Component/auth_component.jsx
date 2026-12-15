import React from "react";
import { useState } from "react";
/* 
    ? Use rfc
    *merges export with the name of the function*/
function Auth_Component() {
  let [email, setEmail] = useState("");
  console.log("email", email);
  return (
    <form action="" className="form-wrapper">
      <label for="email">Email: </label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <label for="pwd">Password: </label>
      <input type="password" id="pwd" name="pwd" minlength="8" />
      <br /> <br />
      <input type="submit" />
    </form>
  );
}
export default Auth_Component;
