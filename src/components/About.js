import React from 'react';
import '../assets/css/About.css';
import { FaHandshake, FaSeedling, FaPeopleCarry } from 'react-icons/fa';

const About = () => {
  return (
    <section className="AboutSwapsiGrid" id="about">
      <div className="about-grid-container">
        <div className="about-grid-text">
          <h2>What Swapsi Stands For</h2>
          <p>
            Swapsi is more than a platfrom — it’s a local movement rooted in connection,
            trust, and making life a little easier for each other.
          </p>
          <p>
            Everyone has something to give. And everyone deserves support.
            At Swapsi, we’re building a space where skills, kindness, and time are the currency.
          </p>
        </div>
        <div className="about-grid-values">
          <div className="value-block">
            <div className="value-icon"><FaHandshake /></div>
            <div className="value-text">
              <h3>Community First</h3>
              <p>Locals helping locals. No ego, no cost — just genuine support.</p>
            </div>
          </div>
          <div className="value-block">
            <div className="value-icon"><FaSeedling /></div>
            <div className="value-text">
              <h3>Growth for All</h3>
              <p>Learn new skills, build confidence, and grow together.</p>
            </div>
          </div>
          <div className="value-block">
            <div className="value-icon"><FaPeopleCarry /></div>
            <div className="value-text">
              <h3>Give & Get Help</h3>
              <p>Offer what you can. Ask for what you need. That’s the swap.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
