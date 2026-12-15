import React from "react";
import { useState } from "react";

import "./auth_component.css";
/* 
    ? Use rfc
    *merges export with the name of the function*/
function Auth_Component() {
  let [fullName, setFullName] = useState("");
  let [password, setPassword] = useState("");
  let [email, setEmail] = useState("");
  console.log("email", email);
  return (
    <form action="" className="form-wrapper">
      {/*   <label for="full_name">Fullname: </label> */}
      <input
        type="text"
        name="full-name"
        id="full_name"
        placeholder="Enter Fullname"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />{" "}
      {/*       <label for="email">Email: </label> */}
      <input
        type="email"
        id="email"
        name="email"
        value={email}
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      {/*     <label for="password">Password: </label> */}
      <input
        type="password"
        placeholder="Enter Password"
        id="password"
        value={password}
        name="password"
        minlength="8"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button>Auth</button>
    </form>
  );
}
export default Auth_Component;
