import React from "react";
import "./Mountains.css";
import leftMount from "../assets/l-mount.png";
import rightMount from "../assets/r-mount.png";
import centerHome from "../assets/home22.png";

const Mountains = () => {
  return (
    <div className="mountains">
      <img src={leftMount} className="left-mountain" alt="Left Mountain" />
      <img src={rightMount} className="right-mountain" alt="Right Mountain" />
      <img src={centerHome} className="centerHome" alt="Center" />
    </div>
  );
};

export default Mountains;
