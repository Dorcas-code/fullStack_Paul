import React from "react";

function Link({ link, linkClass, linkText }) {
  return (
    <a href={link} className={linkClass}>
      {linkText}
    </a>
  );
}

export default Link;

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
