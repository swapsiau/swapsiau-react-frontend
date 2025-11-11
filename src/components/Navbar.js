import React, {useState} from 'react';
import "../assets/css/Navbar.css";
import logo from "../assets/images/Logo.png";


export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <img src={logo} alt="Swapsi Logo" className="navbar-logo" />
        <ul className="navbar-links">
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </div>
    </nav>
  );
}

