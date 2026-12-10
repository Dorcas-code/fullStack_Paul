import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Nav from "./components/Nav/nav";
import Header from "./components/Header/header";

import "./App.css";
import Footer from "./components/Footer/footer";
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

  ? Props 
  * (A property, an attribute)
  * a way for component to communicate
  * parent can trasfer data to a child (but we have a catch, workaround for child to parent)
  * attribute like
  * parent is where the child component gets mounted to 
  * child retrieves it via parameter object

*/
function App() {
  let intro = "Intro to react";
  let logoURL = "example.com";
  let navValues = {
    intro: "#intro",
    about: "#about",
    contact: "#contact",
  };
  return (
    <>
      {/*  <h1 className="header-title"> {intro}</h1> */}
      {/* Mounting React Component */}
      <Nav value={navValues} LogoLink={logoURL} />
      <Header />
      <Footer />
      {/* <nav>
        <a href="https://google.com">intro</a>
      </nav> */}
    </>
  );
}

export default App;
/*
 * module.expots= App */

/* 
  ? Component Challenge
  * Create a Footer component in its own folder
  * it should have its own stylesheet
  * style it just like the header
  * have it say Copyright 2026
  * the year should not be hardcoded but generated
  * you can do it using new Date().getfullYear()
  * mount it in the App.jsx once done

*/
