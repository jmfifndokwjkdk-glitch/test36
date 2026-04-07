import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    // Simulate API call
    setIsLoading(true);
    setTimeout(() => {
      const foundProduct = getProductById(id);
      setProduct(foundProduct);
      setIsLoading(false);
    }, 500);
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    // Show notification
    const notification = document.createElement('div');
    notification.className = 'cart-notification success';
    notification.textContent = `${quantity} ${quantity === 1 ? 'item' : 'items'} added to cart!`;
    document.body.appendChild(notification);

    setTimeout(() => {
      document.body.removeChild(notification);
    }, 3000);
  };

  const updateQuantity = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  if (isLoading) {
    return (
      <div className="product-details-page">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading product details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-page">
        <div className="container">
          <div className="not-found">
            <h2>Product Not Found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <Link to="/products" className="btn btn-primary">
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Mock additional images (in a real app, these would come from the API)
  const productImages = [
    product.image,
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'
  ];

  return (
    <div className="product-details-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="separator">/</span>
          <Link to="/products">Products</Link>
          <span className="separator">/</span>
          <span className="current">{product.name}</span>
        </nav>

        <div className="product-details">
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image">
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="product-image-main"
              />
              {product.isBestDeal && (
                <div className="best-deal-badge-large">
                  🔥 Best Deal
                </div>
              )}
            </div>
            <div className="image-thumbnails">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <p className="product-brand">{product.brand}</p>
            </div>

            {/* Rating */}
            <div className="product-rating-large">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="rating-text">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="product-price-large">
              <span className="current-price">${product.price}</span>
              {product.originalPrice && (
                <span className="original-price">${product.originalPrice}</span>
              )}
            </div>

            {/* Description */}
            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            {/* Features */}
            <div className="product-features">
              <h3>Key Features</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>
                    <span className="feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Add to Cart */}
            <div className="add-to-cart-section">
              <div className="quantity-selector">
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="quantity">{quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(quantity + 1)}
                  disabled={quantity >= 10}
                >
                  +
                </button>
              </div>

              <button
                className="btn btn-primary add-to-cart-btn"
                onClick={handleAddToCart}
                disabled={isInCart(product.id)}
              >
                {isInCart(product.id) ? 'Already in Cart' : `Add ${quantity} to Cart`}
              </button>
            </div>

            {/* Additional Info */}
            <div className="additional-info">
              <div className="info-item">
                <span className="info-icon">🚚</span>
                <span>Free shipping on orders over $500</span>
              </div>
              <div className="info-item">
                <span className="info-icon">🔄</span>
                <span>30-day return policy</span>
              </div>
              <div className="info-item">
                <span className="info-icon">🛡️</span>
                <span>2-year warranty included</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="product-specifications">
          <h2>Specifications</h2>
          <div className="specs-grid">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="spec-item">
                <span className="spec-label">{key.charAt(0).toUpperCase() + key.slice(1)}:</span>
                <span className="spec-value">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products">
          <h2>You Might Also Like</h2>
          <p className="coming-soon">Related products feature coming soon...</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;