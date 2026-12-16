import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Footer from "./components/Footer/footer";
import Nav from "./components/Nav/nav";
import Header from "./components/Header/header";
import Count from "./components/Count/count";
import Auth_Component from "./components/Auth_Component/auth_component";
import Debug from "./components/debug";
import "./App.css";

function App() {
  let someData = "data";
  let [debugValues, setDebugValues] = useState("");
  let [light, setLight] = useState(false);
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

  /* 
    ? console.log(useState("Potato"));
   * output : Potato */
  return (
    <>
      {/*  <h1 className="header-title"> {intro}</h1> */}
      {/* Mounting React Component */}

      <Nav
        value={navValues}
        LogoLink={logoURL}
        mode={light}
        controlMode={setLight}
      />
      {/*       <Header /> */}

      <section id="center" className={light ? "light-mode" : "dark-mode"}>
        {/* <Count /> */}
        <Auth_Component
          fromParentToChild={someData}
          fromChildToParent={setDebugValues}
        />
        <Debug debug={debugValues} />
      </section>
      {/*       <Footer /> */}
    </>
  );
}

export default App;
