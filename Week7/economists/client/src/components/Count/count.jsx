import React from "react";
import { useState } from "react";

function count() {
  let [count, setCount] = useState(0);
  return (
    <div>
      {" "}
      <button
        onClick={() => {
          setCount(count + 1);
          /*   count++;
          console.log(count); */
          /* 
    
            ! update the local variable , but not updating the state variable!
            update count = count + 1 , only update the count variable, but not update the count state variable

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
    </div>
  );
}

export default count;
