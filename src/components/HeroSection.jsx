import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content animate-fade-in">
        <h1 className="hero-title gowing-text">FANTASY CORE</h1>
        <p className="hero-subtitle">COMING DECEMBER 14</p>
        <div className="hero-actions">
          <button className="btn-primary green-glow">LOG IN</button>
          <button className="btn-secondary">REGISTER</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
