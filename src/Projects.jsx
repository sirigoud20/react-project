import React, { useState } from "react";
import image1 from "./assets/image1.png";
import image2 from "./assets/image2.png";
import image3 from "./assets/image3.png";
import vector2 from "./assets/vector2.png";
import "./Projects.css";

const Projects = () => {
  const images = [image1, image2, image3];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="project-container">
      <p className="project-title">Our Awesome Portofolio</p>

      <div className="circle1"></div>
      <div className="circle2"></div>

      <div className="desktop-images">
        <div>
          <img src={image1} className="image1" alt="Image 1" />
          <div className="image1-bg"></div>
        </div>

        <div>
          <img src={image2} className="image2" alt="Image 2" />
          <div className="image2-bg"></div>
        </div>

        <div>
          <img src={image3} className="image3" alt="Image 3" />
          <div className="image3-bg"></div>
        </div>
      </div>

      <div className="mobile-slider">
        <div className="mobile-image-wrapper"></div>
        <img
          src={images[currentIndex]}
          alt="Mobile Project"
          className="mobile-project-image"
        />
        <span className="mobile-slider-left" onClick={handlePrev}></span>
        <span className="mobile-slider-right" onClick={handleNext}></span>
      </div>

      <img src={vector2} alt="Vector 2" className="vector2" />

      <div>
        <span className="slider1"></span>
        <span className="slider2"></span>
        <span className="slider3"></span>
      </div>
    </div>
  );
};

export default Projects;
