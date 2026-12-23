import { useState, useEffect } from "react";
import Input from "./components/Input";

import "./App.css";
import Card from "./components/Card";

import { useParams } from "react-router-dom";
import NoPokemon from "./components/NoPokemon";

function App() {
  // read and extrapolate the pokemon from the param
  let { pokemon } = useParams();
  console.log(pokemon);

  let [search, setSearch] = useState(pokemon || "");

  let [data, setData] = useState(null);

  /* // ? will always be nothing in the array, and only return 1 object for matching search */
  let [btn, setBtn] = useState(false);
  console.log(data);

  /* 
  ? Why cannot call useEffect, useState inside a condition or loop?
  * Because it is not up to us when things render 
  * it is up to React and virtual DOM to when to useEffect, useState
  * We should NOT mess with that
  */
  useEffect(() => {
    /*    if (search) { */
    fetch(`https://pokeapi.co/api/v2/pokemon/${search}`)
      .then((res) => res.json())
      .then((d) => setData(d));
    console.log("this ran");
    /*       } */
  }, [search]);
  /* 
    ? with the dependency inside useEffect(), it loads only the first renderm ad every updates on the "searh" state
  */
  /* 

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon/ditto"); 
    console.log("this ran");
  });

  * this run! logged when the web first load , or other update 
*/

  return (
    <>
      <Input setSearch={setSearch} />
      {!data ? <NoPokemon /> : <Card data={data} />}
      {/* 
        // ? should not give data if there is no data
      */}
      {/*  <Card data={data} />  */}
      <button onClick={() => setBtn(!btn)}>Click</button>
      {/* //? this triggers reload of states, which will trigger React to reload the components
         //? which in turns trigger the useEffect() */}
    </>
  );
}

export default App;
