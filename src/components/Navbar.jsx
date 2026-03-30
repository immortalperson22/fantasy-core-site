import React from 'react';
import './Navbar.css';
import logoIcon from '../assets/logo-icon.png';

const Navbar = () => {
  return (
    <nav className="navbar animate-fade-in">
      <div className="navbar-logo">
        <img src={logoIcon} alt="Planet Play" className="logo-icon" />
        <div className="logo-text">
          <span className="logo-white">PLANET</span>
          <span className="logo-green">PLAY</span>
        </div>
      </div>
      <div className="navbar-links">
        <a href="#story">STORY</a>
        <a href="#features">FEATURES</a>
        <a href="#media">MEDIA</a>
        <a href="#community">COMMUNITY</a>
      </div>
      <div className="navbar-lang">
        <span className="lang-active">EN</span>
        <span className="lang-slash">/</span>
        <span className="lang-inactive">ES</span>
      </div>
    </nav>
  );
};

export default Navbar;
