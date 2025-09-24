
import React from 'react';
import Navbar from './components/Navbar';
import './App.css';


function App() {
  return (
    <div className="App">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <section id="main">
        <div className="name">
          <h2>Welcome to <span>WebDev Expert</span></h2>
          <h1>Your Next Project Starts Here</h1>
          <div className="details">We build modern, responsive, and beautiful web experiences for your business.</div>
          <div className="header-btns">
            <a href="#features" className="header-btn">Get Started</a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features">
        <h1>Features</h1>
        <div className="a-container">
          <div className="a-box">
            <div className="a-b-img">
              <img src="https://img.icons8.com/ios-filled/100/FF1414/web-design.png" alt="Design" />
            </div>
            <div className="a-b-text">
              <h2>Modern Design</h2>
              <p>Clean, modern, and responsive layouts that look great on any device.</p>
            </div>
          </div>
          <div className="a-box">
            <div className="a-b-img">
              <img src="https://img.icons8.com/ios-filled/100/FF1414/rocket--v1.png" alt="Performance" />
            </div>
            <div className="a-b-text">
              <h2>Fast Performance</h2>
              <p>Optimized for speed and efficiency to keep your users engaged.</p>
            </div>
          </div>
          <div className="a-box">
            <div className="a-b-img">
              <img src="https://img.icons8.com/ios-filled/100/FF1414/lock-2.png" alt="Security" />
            </div>
            <div className="a-b-text">
              <h2>Secure</h2>
              <p>Best practices for security to keep your data and users safe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Presentation/Offer Section */}
      <section id="presentaion">
        <div className="pr-heading">
          <h1>Special Offer</h1>
          <div className="details">Get a free consultation for your next web project. Limited time only!</div>
          <div className="pr-btns">
            <a href="#contact" className="pr-btn">Contact Us</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <div className="about-text">
          <h1>About Us</h1>
          <p>We are a team of passionate developers and designers dedicated to building high-quality web solutions. Our mission is to help your business grow online with a stunning and effective web presence.</p>
          <button>Learn More</button>
        </div>
        <div className="about-image">
          <img src="https://img.icons8.com/ios-filled/400/FF1414/developer.png" alt="About" />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <h1>Contact Us</h1>
        <form onSubmit={e => e.preventDefault()}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <input type="submit" value="Send" />
        </form>
      </section>
    </div>
  );
}

export default App;
