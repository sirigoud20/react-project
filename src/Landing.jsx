import "./Landing.css";
import boy from "./assets/boy.svg";
import guyRect from "./assets/guyRect.png";
import vector1 from "./assets/vector1.png";
import { FiArrowUpRight } from "react-icons/fi";
import { Plus } from "lucide-react";

const Landing = () => {
  return (
    <div>
      <div className="bg">
        <div>
          <p className="heading">Build Your Awesome Platform</p>
          <p className="text">
            Enver studio is a digital studio that offers several services such
            as UI/UX Design to developers, we will provide the best service for
            those of you who use our services.
          </p>
        </div>

        <div className="service-btn">
          <span>Our Services</span>
          <FiArrowUpRight />
        </div>

        <div className="guy-container">
          <img src={guyRect} className="guy-rect" alt="Background Rectangle" />

          <img src={boy} className="boy" alt="Boy Image" />
        </div>

        <img src={vector1} alt="Vector 1" className="vect1" />
        <div className="ellipse1"></div>
        <div className="ellipse2"></div>

        <svg
          className="triangle-svg"
          viewBox="0 0 220 260"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon
            points="70,40 220,130 70,220"
            fill="none"
            stroke="white"
            strokeWidth="8"
          />
        </svg>

        <svg
          className="triangle-svg1"
          viewBox="0 0 220 260"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon
            points="70,40 220,130 70,220"
            fill="none"
            stroke="white"
            strokeWidth="2.8"
            className="inner"
          />
        </svg>

        <div className="add">
          <Plus color="white" size={46} strokeWidth={2} className="add-1" />
        </div>

        <div className="rec1"></div>
        <div className="rec3"></div>
        <div className="rec4"></div>
        <div className="rec5"></div>
        <div className="rec6"></div>
      </div>
    </div>
  );
};

export default Landing;
