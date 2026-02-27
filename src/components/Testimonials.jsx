import React, { useState } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Emma Thompson',
    role: 'Patient since 2021',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    text: 'After struggling with cystic acne for years, Dr. Mitchell completely transformed my skin. The personalized treatment plan was exactly what I needed. I\'ve never felt more confident!',
    rating: 5,
  },
  {
    name: 'Carlos Rivera',
    role: 'Patient since 2020',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    text: 'The laser treatment for my sun damage was incredible. The team was professional and caring throughout the entire process. My skin looks 10 years younger!',
    rating: 5,
  },
  {
    name: 'Aisha Johnson',
    role: 'Patient since 2022',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&auto=format&fit=crop&q=80',
    text: 'World-class care from start to finish. The staff is incredibly knowledgeable and made me feel at ease during my first visit. I highly recommend Piel to everyone.',
    rating: 5,
  },
]

function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">What Our Patients Say</h2>
        </div>

        <div className="testimonial-card">
          <div className="quote-icon">"</div>
          <p className="testimonial-text">{t.text}</p>
          <div className="testimonial-rating">
            {'★'.repeat(t.rating)}
          </div>
          <div className="testimonial-author">
            <img src={t.avatar} alt={t.name} />
            <div>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </div>
          </div>
        </div>

        <div className="testimonial-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials