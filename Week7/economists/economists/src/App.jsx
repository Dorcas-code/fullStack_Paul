import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Footer from "./components/Footer/footer";
import Nav from "./components/Nav/nav";
import Header from "./components/Header/header";
import "./App.css";

function App() {
  let intro = "Intro to react";
  let logoURL = "example.com";
  let navValues = {
    intro: "#intro",
    about: "#about",
    contact: "#contact",
  };
  return (
    <>
      {/*  <h1 className="header-title"> {intro}</h1> */}
      {/* Mounting React Component */}
      <Nav value={navValues} LogoLink={logoURL} />
      <Header />

      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default App;
