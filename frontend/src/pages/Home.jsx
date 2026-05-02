import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="hero-section">
      <h1>Intelligent Loan Eligibility Evaluator</h1>
      <p>Analyze your financial footprint to instantly discover matched Indian banks tailored to your CIBIL score and personal income profile.</p>
      <div style={{ marginTop: '2rem' }}>
        <Link to="/register" style={{ marginRight: '1rem' }}>
          <button className="primary-btn" style={{ width: 'auto' }}>Get Started</button>
        </Link>
        <Link to="/login">
          <button className="primary-btn" style={{ background: '#334155', width: 'auto' }}>Login to Dashboard</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
