import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <a className="active" href="#">Home</a>
      <a href="#">About Us</a>
      <a href="#">Service</a>
      <a href="#">Info</a>
      <a href="#">Contact</a>
    </nav>
  );
};

export default Navbar;
