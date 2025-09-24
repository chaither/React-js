import React from 'react';

function Navbar() {
  return (
    <nav>
      <div className="logo">
        <img src="/logo192.png" alt="Logo" />
      </div>
      <ul>
        <li><a href="#main" className="active">Home</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
