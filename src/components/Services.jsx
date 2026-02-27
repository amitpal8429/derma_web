import React from 'react'
import './Services.css'

const services = [
  {
    icon: '🔬',
    title: 'Skin Analysis',
    desc: 'Advanced diagnostic tools to thoroughly analyze your skin type, concerns, and conditions for accurate treatment.',
  },
  {
    icon: '💉',
    title: 'Botox & Fillers',
    desc: 'Safe, minimally-invasive injectables to reduce wrinkles, restore volume, and refresh your appearance naturally.',
  },
  {
    icon: '✨',
    title: 'Laser Therapy',
    desc: 'State-of-the-art laser treatments for skin rejuvenation, pigmentation, hair removal, and scar reduction.',
  },
  {
    icon: '🧴',
    title: 'Acne Treatment',
    desc: 'Comprehensive acne management programs combining clinical treatments and personalized skincare routines.',
  },
  {
    icon: '🌿',
    title: 'Chemical Peels',
    desc: 'Professional-grade chemical exfoliation to reveal smoother, brighter, more youthful-looking skin.',
  },
  {
    icon: '☀️',
    title: 'Sun Damage Repair',
    desc: 'Targeted treatments to repair UV damage, fade sun spots, and protect skin from future harm.',
  },
]

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-header">
          <span className="section-subtitle">What We Offer</span>
          <h2 className="section-title">Our Specialized Courses</h2>
          <p className="services-intro">
            We offer a complete range of dermatological services, from preventive care
            to advanced cosmetic treatments, all performed by board-certified specialists.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href="#appointment" className="service-link">
                Learn More <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services