import { useState } from "react";
import "./Navbar.css";
import LogoIcon from "./assets/logo.png";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar1 = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const showAlert = (message) => {
    if (window.innerWidth <= 768) {
      alert(message);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={LogoIcon} className="logo" alt="logo" />
        <p className="title">Enver</p>
      </div>

      <div className="all-links">
        <a
          href="#home"
          className="link1"
          onClick={() => alert("Home Clicked!")}
        >
          Home
        </a>
        <a
          href="#services"
          className="link2"
          onClick={() => alert("Services Clicked!")}
        >
          Services
        </a>
        <a
          href="#projects"
          className="link3"
          onClick={() => alert("Projects Clicked!")}
        >
          Our Project
        </a>
        <a
          href="#about"
          className="link4"
          onClick={() => alert("About Us Clicked!")}
        >
          About us
        </a>
      </div>

      <div className="contact-container">
        <div className="contact-bg">
          <a
            href="#contact"
            className="contact"
            onClick={() => alert("Contact Us Clicked!")}
          >
            Contact us
          </a>
        </div>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? (
          <FiX size={26} color="#fff" />
        ) : (
          <FiMenu size={26} color="#fff" />
        )}
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <a
          href="#home"
          onClick={() => {
            setMenuOpen(false);
            showAlert("Home Clicked!");
          }}
        >
          Home
        </a>
        <a
          href="#services"
          onClick={() => {
            setMenuOpen(false);
            showAlert("Services Clicked!");
          }}
        >
          Services
        </a>
        <a
          href="#projects"
          onClick={() => {
            setMenuOpen(false);
            showAlert("Projects Clicked!");
          }}
        >
          Our Project
        </a>
        <a
          href="#about"
          onClick={() => {
            setMenuOpen(false);
            showAlert("About Us Clicked!");
          }}
        >
          About us
        </a>
        <a
          href="#contact"
          onClick={() => {
            setMenuOpen(false);
            showAlert("Contact Us Clicked!");
          }}
        >
          Contact us
        </a>
      </div>
    </nav>
  );
};

export default Navbar1;
