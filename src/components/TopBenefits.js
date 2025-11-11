import React from 'react';
import '../assets/css/TopBenefits.css';
import { FaMoneyBillWave, FaLightbulb, FaUsers, FaBalanceScale } from 'react-icons/fa';

const benefits = [

  {
    icon: <FaLightbulb />,
    title: 'Learn New Skills',
    description: 'Build skills by helping and being helped.',
  },
  {
    icon: <FaUsers />,
    title: 'Meet Locals',
    description: 'Connect with people in your neighborhood.',
  },
  {
    icon: <FaBalanceScale />,
    title: 'Flexible & Fair',
    description: 'Swap at your own pace with mutual respect.',
  },
];

const TopBenefits = () => {
  return (
    <section className="TopBenefits">
      <h2>Why Swapsi?</h2>
      <div className="benefit-circle-grid">
        {benefits.map((benefit, index) => (
          <div className="circle-benefit" key={index}>
            <div className="icon-circle">{benefit.icon}</div>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopBenefits;
