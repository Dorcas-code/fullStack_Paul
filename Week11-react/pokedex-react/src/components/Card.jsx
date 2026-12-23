import React from "react";

function Card(props) {
  console.log("card's data:", props.data);
  if (!props.data?.sprites) {
    return <p>No Pokémon data yet.</p>;
  }
  return (
    <div>
      <div className="poke-img">
        <img src={props.data.sprites.front_shiny} alt="" />
      </div>
      <p className="name">
        <b>Name</b>:{props.data.name}
      </p>
      <p className="weight">
        <b>Weight</b>: {props.data.weight}
      </p>
      {/*    <p className="base-experience">Base Experience</p> */}
      <div className="abilities">
        <p>
          <b>Abilities</b>:
        </p>
        {props.data.abilities.map((a) => (
          <p>{a.ability.name}</p>
        ))}
      </div>
    </div>
  );
}

export default Card;
