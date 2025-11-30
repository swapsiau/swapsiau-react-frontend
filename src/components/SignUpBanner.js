import React, { useState } from 'react';
import '../assets/css/SignUpBanner.css';

const SignUpBanner = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error('Failed to submit');
      }

      setStatus('success');
      setFormData({ name: '', email: '' });
    } catch (err) {
      console.error('Signup error:', err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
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
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting…' : 'Sign Up Now'}
        </button>
      </form>

      {status === 'success' && (
        <p className="signup-success">
          Thanks for your interest! We’ll be in touch soon.
        </p>
      )}

      {status === 'error' && (
        <p className="signup-error">
          Something went wrong. Please try again in a moment.
        </p>
      )}
    </section>
  );
};

export default SignUpBanner;