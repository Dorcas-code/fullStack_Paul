import React from "react";

function Debug(props) {
  console.log("debug", props.debug);
  return <h1>{props.debug}</h1>;
}

export default Debug;
