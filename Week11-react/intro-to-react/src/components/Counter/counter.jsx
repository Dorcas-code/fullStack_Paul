import React from "react";

// pass the props argument into the component
function Counter(props) {
  // props becomes an object of values you passed

  // render
  return (
    <div className="counter-container">
      {/* event listener which takes a callback */}
      {/* setTotal is a function used to change the initial state of the value */}
      <button onClick={() => props.setTotal(props.count + 1)}>+</button>
      {/*  
         //  ! props.setTotal(props.count + 1) only this without () =>  will result to infinite loop
         // ! setTotal runs immediately during rendering. It updates the state, which causes another render,
         // ! which calls setTotal again—and this can create an infinite render loop.
         // * props.setTotal(props.count + 1) update data from child to parent
      
   */}
      {/* access the values from the props object */}
      <span>{props.count}</span>
      <button onClick={() => props.setTotal(props.count ? props.count - 1 : 0)}>
        {/* (props.count ? props.count - 1 : 0) is same as if (props.count > 0) , then -1 */}
        -
      </button>
    </div>
  );
}

export default Counter;
