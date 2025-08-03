import React, { useState } from 'react';
import { getCurrentUser } from '../services/auth';
import { submitLegalQuery } from '../services/api';

const Dashboard = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const currentUser = getCurrentUser();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const result = await submitLegalQuery(query);
      setResponse(result);
    } catch (error) {
      setError('Failed to process your query. Please try again later.');
      console.error('Error submitting query:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3>NyayaSetu</h3>
        </div>
        <ul className="sidebar-menu">
          <li className="sidebar-menu-item">
            <a href="#" className="sidebar-menu-link">
              <span className="sidebar-menu-icon">💼</span>
              Legal Resources
            </a>
          </li>
          <li className="sidebar-menu-item">
            <a href="#" className="sidebar-menu-link">
              <span className="sidebar-menu-icon">⚖️</span>
              My Queries
            </a>
          </li>
          <li className="sidebar-menu-item">
            <a href="#" className="sidebar-menu-link">
              <span className="sidebar-menu-icon">📄</span>
              Documents
            </a>
          </li>
          <li className="sidebar-menu-item">
            <a href="#" className="sidebar-menu-link">
              <span className="sidebar-menu-icon">🔍</span>
              Legal Research
            </a>
          </li>
          <li className="sidebar-menu-item">
            <a href="#" className="sidebar-menu-link">
              <span className="sidebar-menu-icon">🏛️</span>
              Court Information
            </a>
          </li>
        </ul>
      </div>
      
      <div className="dashboard-main">
        <div className="dashboard-header">
          <h1>Welcome, {currentUser?.displayName || 'User'}!</h1>
          <p>Ask any legal question, and our AI will provide guidance based on Indian law.</p>
        </div>

        <div className="query-section">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="legal-query">Your Legal Question:</label>
              <textarea
                id="legal-query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="E.g., What are my rights as a tenant in Delhi?"
                rows={5}
                required
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Processing...' : 'Submit Query'}
            </button>
          </form>
        </div>

        {error && <div className="error-message">{error}</div>}

        {response && (
          <div className="response-section">
            <h2>Response:</h2>
            <div className="response-content">
              <p>{response.response}</p>
            </div>
            <div className="disclaimer">
              <p>
                <strong>Disclaimer:</strong> This information is provided as general
                guidance and should not be considered as legal advice. For specific legal
                matters, please consult with a qualified lawyer.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;