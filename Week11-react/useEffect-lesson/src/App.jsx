import { useState, useEffect } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  // ? uncomment to see how moving the window breaks
  /*  function WindowWidth() {
    let [width, setWidth] = useState(window.innerWidth);


      window.addEventListener("resize", () => {
        setWidth(windowWidth, innerWidth);
      });
   

    /* this only run once when open without useEffect*/

  //return <h1>window width: {width}</h1>;
  // } */

  // ? success resize that does not break
  /*  function WindowWidth() {
    let [width, setWidth] = useState(window.innerWidth);

    // ? Allows to subscribe to the browser resize event safely without breaking
    useEffect(() => {
      function handleResize() {
        setWidth(window.innerWidth);
      }
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }, []); */

  /* this only run once when open without useEffect*/
  /* 
    return <h1>window width: {width}</h1>;
  } */

  useEffect(() => {
    console.log("Effect ran every time component update");
  });
  //* every time this component run , "Effect ran" is logged

  useEffect(() => {
    console.log("Effect ran once");
  }, []);
  //* only run once at the start , "Effect ran once" is logged

  let [count, setCount] = useState(0);
  console.log(count);

  let [flag, setFlag] = useState(false);
  console.log(flag);

  useEffect(() => {
    console.log("Effect ran when flag changed");
  }, [flag]);

  return (
    <>
      {/*   {WindowWidth()} */}
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setFlag(!flag)}>Flip Flag</button>
    </>
  );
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

  ? useEffect Dependency
  * useEffect (() => {}, dependency)
  * no dependency, no [] - runs each time
  * empty dependency useEffect(() => {}, []) - runs on render ONLY
  * set the dependency on which useEffect will run
    * useEffect(() => {}, [runsIfthisChanges])
   
  

*/
