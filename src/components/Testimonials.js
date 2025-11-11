import React from 'react';
import '../assets/css/Testimonials.css';
import { FaUserCircle } from 'react-icons/fa';

const testimonials = [
  {
    quote: "Swapsi helped me learn guitar for free and meet some amazing locals!",
    name: "Lisa N.",
    location: "Sunshine, VIC"
  },
  {
    quote: "I swapped resume help for home cooking lessons — such a great idea!",
    name: "Adeel R.",
    location: "Braybrook, VIC"
  },
  {
    quote: "It feels good to be part of a community that supports each other.",
    name: "Maria C.",
    location: "Deer Park, VIC"
  },
   {
    quote: "It feels good to be part of a community that supports each other.",
    name: "Maria C.",
    location: "Deer Park, VIC"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2>What Locals Say</h2>
        <div className="testimonial-cards">
          {testimonials.map((t, index) => (
            <div key={index} className="testimonial-card">
              <FaUserCircle className="testimonial-icon" />
              <p className="testimonial-quote">“{t.quote}”</p>
              <p className="testimonial-name">{t.name}</p>
              <p className="testimonial-location">{t.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
