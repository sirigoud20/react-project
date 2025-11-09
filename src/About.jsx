import React from "react";
import playImage from "./assets/playImage.png";
import "./About.css";

const About = () => {
  return (
    <div>
      <div className="about-container">
        <p className="about-title">Why Enver Is The Best Choice?</p>
        <p className="about-text">
          Watch this one minute video so you understand why you should use our
          services!
        </p>
      </div>

      <div>
        <div className="oval"></div>
        <div className="play-icon"></div>
        <img src={playImage} className="bg-img" alt="play background" />
      </div>
    </div>
  );
};

export default About;
