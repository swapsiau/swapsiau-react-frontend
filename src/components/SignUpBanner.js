import React, { useState } from 'react';
import '../assets/css/SignUpBanner.css';

const SignUpBanner = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Later: send this to backend / API
  };

  return (
    <section className="SignUpBanner" id="SignUpBanner">
      <h2>Interested in Swapsi?</h2>
      <form className="signup-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <button type="submit">Sign Up Now</button>
      </form>
      
    </section>
  );
};

export default SignUpBanner;