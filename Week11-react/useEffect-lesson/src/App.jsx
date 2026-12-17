import { useState, useEffect } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  function windowWidth() {
    let [width, setWidth] = useState(window.innerWidth);

    window.addEventListener("resize", () => {
      setWidth(windowWidth, innerWidth);
    });

    return <h1>window width: ${width}</h1>;
  }

  return <>{windowWidth()}</>;
}

export default App;

/* 
  ? useEffect()
  * React Hook
  * synchronized with changes outside of lifecycle
  * browser page title
  * timer
  * body element (we don't have access to it without using DOM)
  * fetching data

*/
