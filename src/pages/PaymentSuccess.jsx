import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PaymentSuccess.css';

const PaymentSuccess = () => {
  useEffect(() => {
    // Trigger success animation
    const timer = setTimeout(() => {
      const checkmark = document.querySelector('.success-checkmark');
      if (checkmark) {
        checkmark.style.animation = 'checkmark 0.8s ease-in-out';
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="payment-success-page">
      <div className="container">
        <div className="success-container">
          <div className="success-animation">
            <div className="success-checkmark">✓</div>
            <div className="success-circle"></div>
          </div>

          <div className="success-content">
            <h1>Payment Successful!</h1>
            <p className="success-message">
              Thank you for your purchase. Your order has been confirmed and will be shipped soon.
            </p>

            <div className="order-details">
              <h2>Order Details</h2>
              <div className="order-info">
                <div className="info-row">
                  <span>Order Number:</span>
                  <span>#TS-{Date.now().toString().slice(-8)}</span>
                </div>
                <div className="info-row">
                  <span>Estimated Delivery:</span>
                  <span>3-5 business days</span>
                </div>
                <div className="info-row">
                  <span>Shipping Address:</span>
                  <span>Shipped to your provided address</span>
                </div>
              </div>
            </div>

            <div className="success-actions">
              <Link to="/products" className="btn btn-primary">
                Continue Shopping
              </Link>
              <Link to="/" className="btn btn-secondary">
                Back to Home
              </Link>
            </div>

            <div className="success-note">
              <p>
                📧 A confirmation email has been sent to your email address with all the order details.
              </p>
              <p>
                📞 Our customer support team will contact you within 24 hours if we need any additional information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;