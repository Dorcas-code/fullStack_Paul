import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Footer from "./components/Footer/footer";
import Nav from "./components/Nav/nav";
import Header from "./components/Header/header";
import Auth_Component from "./components/Auth_Component/auth_component";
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
        <Auth_Component />
      </section>
      <Footer />
    </>
  );
}

export default App;
