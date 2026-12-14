/* 
? Build with shortcut --> rfce (React functional comonent execution)
*/
import React from "react";
import "./nav.css";
import Link from "../Link/link";

// ? this is where props are passed
function Nav(props) {
  console.log(props);
  console.log(props.LogoLink);
  // ? turn what we have got into 2 arrays
  let navText = Object.keys(props.value);
  let navlinks = Object.values(props.value);
  console.log(navText, navlinks);
  return (
    <nav className="navigation-container">
      {/*  <a href="">Intro</a>
      <a href="">About</a>
      <a href="">Contact</a> */}

      {navlinks.map((t) => (
        <Link link={t} linkText={t.slice(1)} linkClass="link_class" />
      ))}

      {/*.forEach() does not return anything
         .map() return a new array
          .forEach() is for doing something with each item, such as printing it. It returns undefined.
          .map() creates a new array from the values you return */}
    </nav>
  );
}

export default Nav;

/* 
  ? Challenge
  * Based on the above
  * create a link component
  * the link should render an anchor tag
  * it should take tree props :
      * href
      * renderText
      * class
* Import it here
* replace the plain anchor tag with you own tag
*/
