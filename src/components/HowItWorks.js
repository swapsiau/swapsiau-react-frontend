import React from 'react';
import '../assets/css/HIW.css';
import { FaHandsHelping, FaCoins, FaPeopleArrows } from 'react-icons/fa';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaHandsHelping />,
      title: 'Offer a Skill',
      description: 'List something you’re good at — from gardening to graphic design.',
    },
    /*
    {
      icon: <FaCoins />,
      title: 'Earn or Use Points',
      description: 'Swap your skill or spend points you’ve earned from helping others.',
    },*/
    {
      icon: <FaPeopleArrows />,
      title: 'Get Help in Return',
      description: 'Receive a service you need from another local member.',
    },
  ];

  return (
    <section className="HowItWorks" id="how-it-works">
      <h2>How It Works</h2>
      <div className="steps-container">
        {steps.map((step, index) => (
          <div className="step-card" key={index}>
            <div className="step-icon">{step.icon}</div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-desc">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;