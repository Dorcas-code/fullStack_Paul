import { useState, useEffect } from "react";
import Input from "./components/Input";
import "./App.css";

function App() {
  let [search, setSearch] = useState("");
  console.log(search);

  /* 
  ? Why cannot call useEffect, useState inside a condition or loop?
  * Because it is not up to us when things render 
  * it is up to React and virtual DOM to when to useEffect, useState
  * We should NOT mess with that
  */
  /*   useEffect (()=> {

  }) */
  return (
    <>
      <Input setSearch={setSearch} />
    </>
  );
}

export default App;
