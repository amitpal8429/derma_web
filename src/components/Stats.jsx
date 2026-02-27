import React from 'react'
import './Stats.css'

const stats = [
  { number: '12,500+', label: 'Happy Students' },
  { number: '25+', label: 'Years Experience' },
  { number: '15+', label: 'Expert Doctors' },
  { number: '98%', label: 'Success Rate' },
]

function Stats() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {stats.map((stat, i) => (
          <div className="stat-item" key={i}>
            <h3 className="stat-number">{stat.number}</h3>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats