import React from 'react';
import "../assets/css/Features.css";


const Features = () => {

      const features = [
    {
      title: 'Real Community Roots',
      description:
        'Swapsi starts local — right here in Sunshine, VIC — building trust and support from the ground up.',
    },
    {
      title: 'No Cash Required',
      description:
        'Barter skills and services without spending money. Your time and effort are your currency.',
    },
    {
      title: 'Learn & Grow Together',
      description:
        'Attend workshops, join events, and build new skills while helping others in your neighborhood.',
    },
    {
      title: 'Points-Based System (Coming Soon)',
      description:
        'Earn and spend points by helping others, keeping the community cycle moving — even when direct swaps aren’t possible.',
    },
  ];

  return (
    <section className="features">
      <div className="features-container">
        <h2 className="features-title">How Swapsi Stands Out</h2>
        <div className="features-grid">
          {features.map((f, index) => (
            <div key={index} className="feature-card">
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-description">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;