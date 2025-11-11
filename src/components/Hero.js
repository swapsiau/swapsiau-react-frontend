import React from 'react';
import "../assets/css/Hero.css";
import logo from "../assets/images/swapsi-logo.png";


import { motion } from 'framer-motion';



const Hero = () => {

  return (
   <section className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      > 
        
        <img
          src ={logo}
          alt="Swapsi Logo"
          className="hero-logo"
        />
        {/*<h1 className="hero-title">Swapsi</h1>
        <p className="hero-subtitle">your skills, your currency</p>*/}
      </motion.div>
    </section>
  );
};

export default Hero;