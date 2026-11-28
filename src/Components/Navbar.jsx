import React from "react";
import "./Navbar.css";
import logo from "../assets/logo.jpeg";

const Navbar = () => { 

  const scrollToSection = (section) => { 
    document.getElementById(section).scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div className="navbar">
      <img src={logo} alt="Logo" className="logo" />
      <ul className="nav-menu">
        <li onClick={() => scrollToSection("home")}>Home</li>
        <li onClick={() => scrollToSection("about")}>About Me</li>
        <li onClick={() => scrollToSection("services")}>Services</li>
        <li onClick={() => scrollToSection("projects")}>Projects</li>
        <li onClick={() => scrollToSection("contact")}>Contact</li> 
      </ul>

      <div
        className="nav-connect"
        onClick={() => scrollToSection("contact")}
      >
        Connect With Me
      </div>

    </div>
  );
};

export default Navbar;