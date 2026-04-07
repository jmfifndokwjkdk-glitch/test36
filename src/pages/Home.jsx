import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, getBestDeals } from '../data/products';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [bestDeals, setBestDeals] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Get featured products (first 6)
    setFeaturedProducts(products.slice(0, 6));

    // Get best deals
    setBestDeals(getBestDeals());

    // Trigger animations
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className={`hero-content ${isVisible ? 'fade-in' : ''}`}>
            <h1 className="hero-title">
              Discover the Future of
              <span className="hero-highlight"> Mobile Technology</span>
            </h1>
            <p className="hero-subtitle">
              Explore the latest smartphones with cutting-edge features,
              stunning designs, and unbeatable performance.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary hero-btn">
                Shop Now
              </Link>
              <button className="btn btn-secondary hero-btn">
                Learn More
              </button>
            </div>
          </div>
          <div className={`hero-image ${isVisible ? 'slide-in' : ''}`}>
            <div className="hero-phone">
              <img
                src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
                alt="Featured Phone"
                className="phone-image"
              />
              <div className="phone-glow"></div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="floating-elements">
          <div className="floating-card card-1">
            <span className="floating-icon">📱</span>
            <span>Latest Models</span>
          </div>
          <div className="floating-card card-2">
            <span className="floating-icon">⚡</span>
            <span>Fast Delivery</span>
          </div>
          <div className="floating-card card-3">
            <span className="floating-icon">🔒</span>
            <span>Secure Payment</span>
          </div>
        </div>
      </section>

      {/* Best Deals Section */}
      <section className="best-deals">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              🔥 Best Deals
            </h2>
            <p className="section-subtitle">
              Limited time offers on premium smartphones
            </p>
          </div>

          <div className="deals-grid grid grid-4">
            {bestDeals.map((product, index) => (
              <div
                key={product.id}
                className={`deal-item ${isVisible ? 'fade-in' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="view-all-container">
            <Link to="/products" className="btn btn-secondary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Featured Products
            </h2>
            <p className="section-subtitle">
              Handpicked selection of our most popular smartphones
            </p>
          </div>

          <div className="products-grid grid grid-3">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`product-item ${isVisible ? 'fade-in' : ''}`}
                style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid grid grid-3">
            <div className={`feature-card ${isVisible ? 'fade-in' : ''}`}>
              <div className="feature-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>Free shipping on all orders over $500</p>
            </div>

            <div className={`feature-card ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: '0.2s' }}>
              <div className="feature-icon">🔄</div>
              <h3>30-Day Returns</h3>
              <p>Easy returns within 30 days of purchase</p>
            </div>

            <div className={`feature-card ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: '0.4s' }}>
              <div className="feature-icon">🛡️</div>
              <h3>Secure Payment</h3>
              <p>100% secure payment processing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-home">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Updated</h2>
            <p>Get the latest deals and product updates delivered to your inbox</p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input"
              />
              <button className="btn btn-primary newsletter-btn">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;