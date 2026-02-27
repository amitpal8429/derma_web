import React from 'react'
import './Blog.css'

const posts = [
  {
    title: '10 Daily Habits for Glowing, Healthy Skin',
    category: 'Skin Tips',
    date: 'Feb 10, 2026',
    img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&auto=format&fit=crop&q=80',
    excerpt: 'Small, consistent daily habits can make a dramatic difference in your skin health over time. Discover the top 10 dermatologist-approved routines.',
  },
  {
    title: 'Understanding SPF: Which Sunscreen is Right for You?',
    category: 'Sun Protection',
    date: 'Jan 28, 2026',
    img: 'https://images.unsplash.com/photo-1526763034658-baa2e3ad1517?w=500&auto=format&fit=crop&q=80',
    excerpt: 'Navigating sunscreen options can be confusing. Our dermatologists break down what the numbers mean and which formula suits your skin type.',
  },
  {
    title: 'The Truth About Anti-Aging Ingredients That Actually Work',
    category: 'Anti-Aging',
    date: 'Jan 15, 2026',
    img: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500&auto=format&fit=crop&q=80',
    excerpt: 'With so many skincare products on the market, learn which scientifically-backed ingredients truly deliver anti-aging results.',
  },
]

function Blog() {
  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Blog</span>
          <h2 className="section-title">Latest Skin Care Tips</h2>
        </div>

        <div className="blog-grid">
          {posts.map((post, i) => (
            <article className="blog-card" key={i}>
              <div className="blog-img">
                <img src={post.img} alt={post.title} />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-body">
                <time>{post.date}</time>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#" className="blog-link">Read More →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog