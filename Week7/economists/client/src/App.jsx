import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Footer from "./components/Footer/footer";
import Nav from "./components/Nav/nav";
import Header from "./components/Header/header";
import Auth_Component from "./components/Auth_Component/auth_component";
import "./App.css";

function App() {
  let intro = "Intro to react";
  let logoURL = "example.com";
  let navValues = {
    intro: "#intro",
    about: "#about",
    contact: "#contact",
  };

  // * useState is an array with a variable and a function
  // * [test, setTest ] is object destructure
  // * or test[1]() will looks weird

  let [count, setCount] = useState(0);

  /* 
    ? console.log(useState("Potato"));
   * output : Potato */
  return (
    <>
      {/*  <h1 className="header-title"> {intro}</h1> */}
      {/* Mounting React Component */}

      <Nav value={navValues} LogoLink={logoURL} />
      <Header />
      <button
        onClick={() => {
          count++;
          console.log(count);
          /* 
            ! this will update
            ! update the local variable , but not updating the state variable!
          */
          /* 
          ! setCount(count++);
          * count = count + 1, only update count locally, not update the state cariable
          this will update local value , but not the old variable
          ! Why is this duplicate?
           */
          /*    console.log((count) => count + 1);
          console.log("count not duplicate", count); */
          // ?setCount((count) => count + 1);
          // ? this will not duplicate
        }}
      >
        Click Me
      </button>
      <h1>{count}</h1>
      {/*  
      // ! remains the same
        
      */}
      <section id="center">{/*  <Auth_Component /> */}</section>
      <Footer />
    </>
  );
}

export default App;
