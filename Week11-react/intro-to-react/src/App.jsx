import { useState } from "react"; /* auto import when using useSate */
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Nav from "./components/Nav/nav";
import Header from "./components/Header/header";
import Counter from "./components/Counter/counter";
import "./App.css";
import Footer from "./components/Footer/footer";
import Input from "./components/Input/input";
import Output from "./components/Output/output";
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

  ? States (data that change instantly)
  * A way for our react application to store data and watch it for any changes
  * when a change occurs, a re-render will trigger
  * a state is watched by a useState hook
  * a hook is a function in React responsible for tracking
*/
function App() {
  let intro = "Intro to react";
  let logoURL = "example.com";

  // ! Never mutate state directly
  let [navValues, setNavValues] = useState({
    intro: "#intro",
    about: "#about",
    contact: "#contact",
  });
  function handleClick() {
    total += 1; // this only updates the data
    document.querySelector("#total").textContent = total; // need this to display on page
    console.log(total);
  }

  function handleUpfateOfState() {
    setNavValues(
      (prevValue) => (
        console.log("prevValue", prevValue),
        {
          ...prevValue,
          ["about"]: "something",
        }
      ),
    );
  }

  //     value, setFx           hook(initialValue)
  let [total, setTotal] = useState(0);
  // stateFx is always named setNameOfVaruable
  // this can updates the data and on screen the same time
  // * useState is an array with the variable , and a function that update the variable
  // *  useSate tells React "Hey the varaible for example: total is updating!"

  console.log(total);

  let [text, setText] = useState("");
  return (
    <>
      {/*  <h1 className="header-title"> {intro}</h1> */}
      {/* Mounting React Component */}
      <Nav value={navValues} LogoLink={logoURL} />
      <Counter count={total} title={"Counter App"} setTotal={setTotal} />
      <div className="input=container">
        <Input setText={setText} />
        <Output text={text} />
      </div>
      <Header />
      <button onClick={handleUpfateOfState}>click Me</button>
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
