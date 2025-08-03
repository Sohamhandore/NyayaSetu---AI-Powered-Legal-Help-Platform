import React from 'react';
import { Link } from 'react-router-dom';
import { getCurrentUser } from '../services/auth';

const Home = () => {
  const currentUser = getCurrentUser();

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <div className="legal-icon">⚖️</div>
          <h1>NyayaSetu</h1>
          <h2>AI-Powered Legal Help Platform</h2>
          <p>
            Get instant guidance on legal matters, understand your rights, and navigate
            the Indian legal system with confidence.
          </p>
          {currentUser ? (
            <Link to="/dashboard" className="btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <div className="hero-buttons">
              <Link to="/register" className="btn-primary">
                Get Started
              </Link>
              <Link to="/login" className="btn-secondary">
                Login
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="features-section">
        <h2>How NyayaSetu Helps You</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Simple Legal Guidance</h3>
            <p>Ask questions in plain language and get easy-to-understand answers based on Indian law.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Know Your Rights</h3>
            <p>Understand your legal rights and options in various situations without complex legal jargon.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚖️</div>
            <h3>Legal Document Assistance</h3>
            <p>Get help understanding legal documents and procedures relevant to your situation.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Create an Account</h3>
            <p>Sign up for free to access the NyayaSetu platform.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Ask Your Question</h3>
            <p>Type your legal query in simple, everyday language.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Get Guidance</h3>
            <p>Receive AI-powered guidance based on Indian laws and regulations.</p>
          </div>
        </div>
      </section>

      <section className="disclaimer-section">
        <div className="disclaimer-content">
          <h3>Important Disclaimer</h3>
          <p>
            NyayaSetu provides general legal information and guidance, not legal advice.
            For specific legal matters, please consult with a qualified lawyer. The information
            provided by our AI system should be used as a starting point for understanding
            legal concepts and options.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;