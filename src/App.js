import React, { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const muffins = [
    { id: 1, name: 'Blueberry Bliss', price: '$4.50', desc: 'Fresh blueberries with a hint of vanilla' },
    { id: 2, name: 'Chocolate Chunk', price: '$4.75', desc: 'Rich chocolate chips throughout' },
    { id: 3, name: 'Strawberry Sunrise', price: '$4.50', desc: 'Tart strawberry with sweet glaze' },
    { id: 4, name: 'Banana Walnut', price: '$4.50', desc: 'Classic combo with crunchy walnuts' },
    { id: 5, name: 'Lemon Poppy', price: '$4.75', desc: 'Zesty lemon with poppy seed texture' },
    { id: 6, name: 'Double Chocolate', price: '$5.00', desc: 'Chocolate muffin with chocolate chips' },
  ];

  const coffees = [
    { id: 1, name: 'Espresso', price: '$3.00', desc: 'Bold, rich, and concentrated' },
    { id: 2, name: 'Cappuccino', price: '$4.50', desc: 'Smooth espresso with steamed milk' },
    { id: 3, name: 'Latte', price: '$4.50', desc: 'Creamy espresso and velvety milk' },
    { id: 4, name: 'Americano', price: '$3.50', desc: 'Espresso with hot water' },
    { id: 5, name: 'Mocha', price: '$5.00', desc: 'Espresso, milk, and rich chocolate' },
    { id: 6, name: 'Iced Coffee', price: '$4.00', desc: 'Refreshing cold brew' },
  ];

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">🧁 Bakery Bliss</div>
          <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
            <a href="#home" className="nav-link" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#products" className="nav-link" onClick={() => setMenuOpen(false)}>Products</a>
            <a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Welcome to Bakery Bliss</h1>
          <p>Freshly baked muffins and artisan coffee</p>
          <button className="cta-button">Order Now</button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products">
        <div className="container">
          <h2>Our Products</h2>

          {/* Muffins */}
          <div className="product-category">
            <h3>🧁 Delicious Muffins</h3>
            <div className="product-grid">
              {muffins.map(muffin => (
                <div key={muffin.id} className="product-card">
                  <div className="product-icon">🧁</div>
                  <h4>{muffin.name}</h4>
                  <p className="product-desc">{muffin.desc}</p>
                  <p className="product-price">{muffin.price}</p>
                  <button className="add-btn">Add to Cart</button>
                </div>
              ))}
            </div>
          </div>

          {/* Coffee */}
          <div className="product-category">
            <h3>☕ Craft Coffee</h3>
            <div className="product-grid">
              {coffees.map(coffee => (
                <div key={coffee.id} className="product-card">
                  <div className="product-icon">☕</div>
                  <h4>{coffee.name}</h4>
                  <p className="product-desc">{coffee.desc}</p>
                  <p className="product-price">{coffee.price}</p>
                  <button className="add-btn">Add to Cart</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About Us</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                At Bakery Bliss, we believe in using only the finest ingredients to create
                delicious, fresh-baked muffins every day. Our passion is delivering happiness
                through exceptional baked goods and premium coffee.
              </p>
              <p>
                Each muffin is handcrafted with love, and our coffee is sourced from sustainable
                farms around the world. We're dedicated to providing you with the best taste and
                quality experience from the moment you walk through our door.
              </p>
            </div>
            <div className="about-features">
              <div className="feature">
                <span className="feature-icon">✨</span>
                <h4>Fresh Daily</h4>
                <p>Baked fresh every morning</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🌱</span>
                <h4>Quality Ingredients</h4>
                <p>Only the best ingredients used</p>
              </div>
              <div className="feature">
                <span className="feature-icon">❤️</span>
                <h4>Made with Love</h4>
                <p>Crafted with passion</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="info-item">
                <h4>📍 Location</h4>
                <p>123 Baker Street<br/>Sweet Town, ST 12345</p>
              </div>
              <div className="info-item">
                <h4>📞 Phone</h4>
                <p>(555) 123-4567</p>
              </div>
              <div className="info-item">
                <h4>⏰ Hours</h4>
                <p>Mon-Fri: 7AM - 7PM<br/>Sat-Sun: 8AM - 6PM</p>
              </div>
              <div className="info-item">
                <h4>📧 Email</h4>
                <p>hello@bakerybliss.com</p>
              </div>
            </div>
            <form className="contact-form">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" rows="5" required></textarea>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 Bakery Bliss. All rights reserved. 🧁☕</p>
      </footer>
    </div>
  );
}

export default App;
