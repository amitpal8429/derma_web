import React from 'react'
import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
      
        <div className="about-images">
          <div className="about-img-main">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&auto=format&fit=crop&q=80"
              alt="Doctor"
            />
          </div>
          <div className="about-img-secondary">
            <img
              src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=400&auto=format&fit=crop&q=80"
              alt="Clinic"
            />
          </div>
          <div className="about-experience-badge">
            <strong>25+</strong>
            <span>Years of Excellence</span>
          </div>
        </div>

       
        <div className="about-content">
          <span className="section-subtitle">About Us</span>
          <h2 className="section-title">We Provide Best Skin Care Treatment</h2>
          <p>
            At Piel, we combine cutting-edge dermatological science with a compassionate,
            patient-first approach. Our board-certified dermatologists are dedicated to
            helping you achieve your healthiest, most radiant skin.
          </p>
          <p>
            From acne treatment to advanced anti-aging therapies, we offer a comprehensive
            range of services tailored to your unique skin needs.
          </p>

          <ul className="about-features">
            <li>
              <span className="feature-icon">✓</span>
              Board-Certified Dermatologists
            </li>
            <li>
              <span className="feature-icon">✓</span>
              State-of-the-Art Equipment
            </li>
            <li>
              <span className="feature-icon">✓</span>
              Personalized Treatment Plans
            </li>
            <li>
              <span className="feature-icon">✓</span>
              FDA-Approved Procedures
            </li>
          </ul>

          <a href="#appointment" className="btn btn-primary">Learn More</a>
        </div>
      </div>
    </section>
  )
}

export default About