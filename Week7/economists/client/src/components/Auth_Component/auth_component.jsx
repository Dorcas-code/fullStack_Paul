import React from "react";
import { useState } from "react";

import "./auth_component.css";
/* 
    ? Use rfc
    *merges export with the name of the function
    
    ? Conditional Rendering
    * allows us to render parts of UI based on a condition
    * can ONLY use expressions within React's return statement
    * A statement is an instruction of code (may not have value), an expression must return a value
    
    */
function Auth_Component(props) {
  // ? Props cannot be changed, and only from parent to child
  console.log(props.fromParentToChild);
  let [fullName, setFullName] = useState("");
  let [password, setPassword] = useState("");
  let [email, setEmail] = useState("");
  let [login, setLogin] = useState(false);
  console.log("login", login);

  return (
    <form action="" className="form-wrapper">
      {/*   <label for="full_name">Fullname: </label> */}
      {!login ? null : (
        <input
          type="text"
          name="full-name"
          id="full_name"
          placeholder="Enter Fullname"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            props.fromChildToParent(e.target.value);
            /* //! send data from child to parent */
          }}
        />
      )}
      {/*       <l==abel for="email">Email: </label> */}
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
      <button type="button">Auth</button>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          setLogin(!login);
        }}
      >
        {login ? "Register" : "Login"}
        {/* 
          if(login) {return "Register"}

          this will cause error
        */}
      </button>
      {/* button in form default is type="submit" */}
    </form>
  );
}
export default Auth_Component;
