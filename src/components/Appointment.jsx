import React, { useState } from 'react'
import './Appointment.css'

function Appointment() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="appointment" id="appointment">
      <div className="container appointment-grid">
   
        <div className="appointment-info">
          <span className="section-subtitle">Book a Visit</span>
          <h2 className="section-title" style={{ color: 'white' }}>
            Schedule Your Appointment
          </h2>
          <p>
            Take the first step toward healthier skin. Our team will get back to
            you within 24 hours to confirm your appointment.
          </p>

          <div className="contact-items">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <strong>Our Location</strong>
                <span>123 Skin Care Blvd, New York, NY 10001</span>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <strong>Phone Number</strong>
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">⏰</span>
              <div>
                <strong>Working Hours</strong>
                <span>Mon – Fri: 8AM – 6PM | Sat: 9AM – 4PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="appointment-form">
          {submitted ? (
            <div className="success-msg">
              <span>✓</span>
              <h3>Appointment Request Sent!</h3>
              <p>We'll contact you within 24 hours to confirm your booking.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-row">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                />
                <select name="service" value={form.service} onChange={handleChange} required>
                  <option value="">Select a Service</option>
                  <option>Skin Analysis</option>
                  <option>Botox & Fillers</option>
                  <option>Laser Therapy</option>
                  <option>Acne Treatment</option>
                  <option>Chemical Peels</option>
                  <option>Sun Damage Repair</option>
                </select>
              </div>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
              />
              <textarea
                name="message"
                placeholder="Additional notes or concerns..."
                rows={4}
                value={form.message}
                onChange={handleChange}
              />
              <button type="submit" className="btn btn-primary submit-btn">
                Book Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Appointment