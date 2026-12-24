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
  /*   console.log("login", login); */

  let apiPOST = (e) => {
    let url = !login
      ? "http://127.0.0.1:4000/login"
      : "http://127.0.0.1:4000/register";

    let body = !login
      ? { email, password }
      : { full_name: fullName, email, password };

    console.log(body);
    /*    // output: object
      {
        "email": "d",
        "password": "dd1234"
      } */
    console.log(JSON.stringify(body));

    /*    // output: JSON object 
     ? JSON object lighter and easier to send over the internet
        {"email":"d","password":"dd1234"}
   */

    fetch(url, {
      method: "POST",
      body: JSON.stringify(body),
      headers: new Headers({
        "Content-Type": "application/json",
      }),
    })
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.log(err));
  };

  /*
    ? Fetch + POST
    * we can send all types of requests using fetch 
    * second parameter has options { }
    * can define method, body, headers and so on

    ? Fetch + .then()
    * 1. fetch() waits for the server’s response. The first .then() receives it as res.
    * 2.1 res.json() reads and converts the response body. That also takes time,
    * 2.2 so the second .then() waits for it and receives the result as data.
   */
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
        minLength="8"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="button" onClick={apiPOST}>
        Go
      </button>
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

/* 
  ? Storing Stuff in the Browser
  * browsers can temporarily store data
  * this data is related to the website(s) or web app(s)
  * accessed via inspector > application tab
  * there are all examples of clien-side cache
  * cppkies, session, and local storage can be accessed in JS
  * key : value pairs
  ! source of XSS and XSRF attacks

  ? Three ways to store data in the browser
  * cookie
    * sent to the server with each HTTP request 
    * around 4KB size limit
    * expiration configuration
    * shared across tabs (same domain)
    * can be secure (HTTP or HTTPS) but XSS vulnerable
    * slow performance because sent with requests
    * auth, tracking and server comm
  *session storage
    * not sent to the server
    * 5mb limit
    * expires the moment tab or window is closed
    * available in current tab only
    * XSS vulnerability
    * fast
    * UI state changes (data lists, form data)
  * local storage
    * not sent to the server
    * 5mb limit
    * stays around unless cleared
    * shared across same origin tabs
    * XSS vulnerable
    * fast
    * auth, and persistent data such as theme, preference, token, etc
*/
