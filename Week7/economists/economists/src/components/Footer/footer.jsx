/* 
? Build with shortcut --> rfce (React functional comonent execution)
*/
import React from "react";
import "./footer.css";

function Footer() {
  let year = new Date().getFullYear();
  return (
    <nav className="footer-container">
      <a href="">Intro</a>
      <a href="">About</a>
      <a href="">Contact</a>
      <p>Copyright {year}</p>
    </nav>
  );
}

export default Footer;
