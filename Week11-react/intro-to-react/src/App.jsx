import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
/* 
  ? React Component
  * building block of React application
  * consists of function (or class)
  * function consists of return 
      * what's in return gets rendered to the page
  * the topmost main component is called App
  * every component if gets exported 
    * imports/exports use ES modelr dstyle, notfoonet


  ? Fragments
  * components can only return one element
  * can encapsulate in div(but then you get divitis - overusing generic <div> tags )
  * React built Fragments <></>
   * they don't render
   * Also visible as <Fragment>


  ? Templating
  * process of passing variables into component's to render 

  ? JSX
  * React's own language
  * syntactic sugar over JavaScript and HTML
  * we will expand on JSX's rules throughout

*/
function App() {
  let intro = "Intro to react";
  return (
    <>
      <h1 className="header-title"> {intro}</h1>
      <nav>
        <a href="https://google.com">intro</a>
      </nav>
    </>
  );
}

export default App;
/*
 * module.expots= App */
