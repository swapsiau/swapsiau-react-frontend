import React from 'react';
import Hero from '../components/Hero.js';
import NavBar from '../components/Navbar.js';
import About from '../components/About.js';
import Features from '../components/Features.js';
import HowItWorks from '../components/HowItWorks.js';
import TopBenefits from '../components/TopBenefits.js';
import Testimonials from '../components/Testimonials.js';
import SocialProof from '../components/Testimonials.js';
import SignUpBanner from '../components/SignUpBanner.js';


import CTA from '../components/CTA.js';
import Footer from '../components/Footer.js';

const HomePage = () => {

  return (
    <div>
      <NavBar />
      <Hero />
      <HowItWorks />
      <SignUpBanner />
      <About />
      <TopBenefits />
      {/*<Testimonials />
      <About />
      <Features />
      <CTA />*/}
      <Footer />
    </div>
 
  );
};

export default HomePage;