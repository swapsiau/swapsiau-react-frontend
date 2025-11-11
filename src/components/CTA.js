import React from 'react';
import "../assets/css/CTA.css";


const CTA = () => {

  return (
    <section className="cta">
      <h2 className="cta-title">Ready to Swap?</h2>
      <p className="cta-text">Live in Braybrook VIC? Got a skill? Let’s build something real together.</p>
      <div className="cta-buttons">
        <button className="btn-primary">Join the Waitlist</button>
        <button className="btn-outline">List Your First Skill</button>
      </div>
    </section>
  );
};

export default CTA;