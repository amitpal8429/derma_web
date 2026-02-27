import React from 'react'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
    
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&auto=format&fit=crop&q=80"
          alt="Dermatology clinic"
        />
        <div className="hero-overlay"></div>
      </div>

    
      <div className="container hero-content">
        <span className="section-subtitle">Welcome to Piel Skin Care</span>
        <h1 className="hero-title">
          Your Skin Deserves<br />
          The Best Care
        </h1>
        <p className="hero-desc">
          Expert dermatological treatments for healthy, radiant skin.
          Trusted by thousands of patients worldwide.
        </p>
        <div className="hero-btns">
          <a href="#appointment" className="btn btn-primary">Book Appointment</a>
          <a href="#services" className="btn btn-outline">Our Services</a>
        </div>

       
        <div className="hero-badges">
          <div className="badge">
            <strong>Mon - Fri</strong>
            <span>8:00 AM – 6:00 PM</span>
          </div>
          <div className="badge-divider"></div>
          <div className="badge">
            <strong>Call Us</strong>
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="badge-divider"></div>
          <div className="badge">
            <strong>Emergency</strong>
            <span>24/7 Support</span>
          </div>
        </div>
      </div>

     
      <div className="scroll-down">
        <span></span>
      </div>
    </section>
  )
}

export default Hero