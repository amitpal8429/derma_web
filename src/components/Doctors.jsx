import React from 'react'
import './Doctors.css'

const doctors = [
  {
    name: 'Dr. Sarah Mitchell',
    title: 'Chief Dermatologist',
    img: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400&auto=format&fit=crop&q=80',
    speciality: 'Cosmetic Dermatology',
  },
  {
    name: 'Dr. James Thornton',
    title: 'Laser Specialist',
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&auto=format&fit=crop&q=80',
    speciality: 'Laser & Aesthetic',
  },
  {
    name: 'Dr. Priya Sharma',
    title: 'Skin Cancer Specialist',
    img: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&auto=format&fit=crop&q=80',
    speciality: 'Medical Dermatology',
  },
  {
    name: 'Dr. Mark Davis',
    title: 'Pediatric Dermatologist',
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80',
    speciality: 'Pediatric Skin Care',
  },
]

function Doctors() {
  return (
    <section className="doctors" id="doctors">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Team</span>
          <h2 className="section-title">Meet Our Expert Doctors</h2>
        </div>

        <div className="doctors-grid">
          {doctors.map((doc, i) => (
            <div className="doctor-card" key={i}>
              <div className="doctor-img">
                <img src={doc.img} alt={doc.name} />
                <div className="doctor-social">
                  <a href="#">in</a>
                  <a href="#">tw</a>
                  <a href="#">fb</a>
                </div>
              </div>
              <div className="doctor-info">
                <span className="doctor-speciality">{doc.speciality}</span>
                <h3>{doc.name}</h3>
                <p>{doc.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Doctors