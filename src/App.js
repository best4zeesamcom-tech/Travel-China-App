import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Mountains from "./components/Mountains";
import "./App.css";
import homeBg from "./assets/home11.png";

function App() {
  return (
    <div
      className="App"
      style={{
        minHeight: "100vh",
        background: `url(${homeBg}) no-repeat center / cover`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Navbar />
      <Hero />
      <Mountains />
    </div>
  );
}

export default App;
