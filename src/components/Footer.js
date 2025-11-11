import React from 'react';
import "../assets/css/Footer.css";


const Footer = () => {

  return (
   <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Swapsi</p>
    </footer>
  );
};

export default Footer;