import React from 'react';
import { NavLink } from 'react-router-dom';

const NavBar = () => {
  const linkClass = ({ isActive }) => isActive ? 'nav-link active' : 'nav-link';
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li><NavLink to="/" className={linkClass}>Home</NavLink></li>
        <li><NavLink to="/education" className={linkClass}>Education</NavLink></li>
        <li><NavLink to="/skills" className={linkClass}>Skills</NavLink></li>
        <li><NavLink to="/projects" className={linkClass}>Projects</NavLink></li>
        <li><NavLink to="/experience" className={linkClass}>Experience</NavLink></li>
        <li><NavLink to="/achievements" className={linkClass}>Achievements</NavLink></li>
        <li><NavLink to="/thermostat" className={linkClass}>Thermostat</NavLink></li>
        <li><NavLink to="/timer" className={linkClass}>Timer</NavLink></li>
      </ul>
    </nav>
  );
};

export default NavBar;


