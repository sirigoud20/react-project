import React from "react";
import "./Services1.css";
import development from "./assets/development.svg";
import designer from "./assets/designer.svg";
import graphik from "./assets/graphik.svg";
import motion from "./assets/motion.svg";
import photography from "./assets/photography.svg";
import videography from "./assets/videography.svg";
import { Plus } from "lucide-react";

const services = [
  {
    icon: development,
    color: "rgba(84,84,212,0.1)",
    title: "Development",
    desc: "Create a platform with the best and coolest quality from us.",
  },
  {
    icon: designer,
    color: "rgba(240,64,55,0.1)",
    title: "UI/UX Designer",
    desc: "We provide UI/UX Design services, and of course with the best quality.",
  },
  {
    icon: graphik,
    color: "rgba(254,220,90,0.1)",
    title: "Graphik Designer",
    desc: "We provide Graphic Design services, with the best designers.",
  },
  {
    icon: motion,
    color: "rgba(254,220,90,0.1)",
    title: "Motion Graphik",
    desc: "Create a platform with the best and coolest quality from us.",
  },
  {
    icon: photography,
    color: "rgba(84,84,212,0.1)",
    title: "Photography",
    desc: "We provide Photography services, and of course with the best quality.",
  },
  {
    icon: videography,
    color: "rgba(240,64,55,0.1)",
    title: "Videography",
    desc: "Create a platform with the best and coolest quality from us.",
  },
];

const Services1 = () => {
  return (
    <div>
      <section className="service-section">
        <div className="service-container">
          <p className="service-title">The Service We Provide For You</p>

          <Plus color="white" size={46} strokeWidth={2} className="add-2" />
          <Plus color="white" size={46} strokeWidth={2} className="add-3" />

          <svg
            className="tri1-svg"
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
            className="tri2-svg"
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

          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card">
                <div className="icon-bg" style={{ backgroundColor: s.color }}>
                  <img src={s.icon} alt={s.title} className="service-icon" />
                </div>
                <p className="service-name">{s.title}</p>
                <p className="service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services1;
