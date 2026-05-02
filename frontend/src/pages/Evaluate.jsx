import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Evaluate = () => {
  const { token } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    monthlyIncome: '',
    employmentType: 'Salaried',
    existingLoans: '',
    cibilScore: '',
    requiredLoanAmount: '',
    loanPurpose: 'Personal Loan',
    loanType: 'EMI',
    tenureYears: '5',
    hasAsset: false,
    assetType: 'Property / Land',
    assetValue: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loanPurposes = [
    'Personal Loan', 'Home Loan', 'Car Loan', 'Education Loan',
    'Business Loan', 'Gold Loan', 'Medical Loan', 'Travel Loan',
    'Wedding Loan', 'Other'
  ];

  const assetTypes = [
    'Property / Land', 'Gold', 'Stocks / Shares', 'Mutual Funds',
    'Fixed Deposits', 'Bonds', 'Vehicles', 'Other'
  ];

  const onChange = e => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const onSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('http://localhost:5000/api/applications/calculate-loan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
          monthlyIncome: Number(formData.monthlyIncome),
          existingLoans: Number(formData.existingLoans),
          cibilScore: Number(formData.cibilScore),
          requiredLoanAmount: Number(formData.requiredLoanAmount),
          tenureYears: Number(formData.tenureYears),
          hasAsset: formData.hasAsset,
          assetType: formData.assetType,
          assetValue: formData.hasAsset ? Number(formData.assetValue) : 0
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Evaluation failed');
      
      if (data.status === 'Approved' && data.offers?.length > 0) {
        // Sort offers to find the best one (lowest interest rate)
        data.offers.sort((a, b) => a.interestRate - b.interestRate);
      }
      
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel panel-large">
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Check Loan Eligibility & Amount</h2>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <form onSubmit={onSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" value={formData.name} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label>Age</label>
          <input type="number" name="age" value={formData.age} onChange={onChange} required min="18" max="70" />
        </div>
        <div className="form-group">
          <label>Monthly Income (₹)</label>
          <input type="number" name="monthlyIncome" value={formData.monthlyIncome} onChange={onChange} required min="0" />
        </div>
        <div className="form-group">
          <label>Employment Type</label>
          <select name="employmentType" value={formData.employmentType} onChange={onChange}>
            <option value="Salaried">Salaried</option>
            <option value="Self-Employed">Self-Employed</option>
            <option value="Business">Business</option>
          </select>
        </div>
        <div className="form-group">
          <label>Existing EMI (₹/month)</label>
          <input type="number" name="existingLoans" value={formData.existingLoans} onChange={onChange} required min="0" />
        </div>
        <div className="form-group">
          <label>CIBIL Score</label>
          <input type="number" name="cibilScore" value={formData.cibilScore} onChange={onChange} required min="300" max="900" />
        </div>
        
        <div className="form-group">
          <label>Required Loan Amount (₹)</label>
          <input type="number" name="requiredLoanAmount" value={formData.requiredLoanAmount} onChange={onChange} required min="1000" />
        </div>
        <div className="form-group">
          <label>Loan Purpose</label>
          <select name="loanPurpose" value={formData.loanPurpose} onChange={onChange}>
            {loanPurposes.map(purpose => (
              <option key={purpose} value={purpose}>{purpose}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Loan Type</label>
          <select name="loanType" value={formData.loanType} onChange={onChange}>
            <option value="EMI">EMI Loan (Reducing Balance)</option>
            <option value="Normal">Normal Loan (Simple Interest)</option>
          </select>
        </div>
        <div className="form-group">
          <label>Tenure (Years)</label>
          <input type="number" name="tenureYears" value={formData.tenureYears} onChange={onChange} required min="1" max="30" />
        </div>

        <div className="form-group" style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input type="checkbox" name="hasAsset" checked={formData.hasAsset} onChange={onChange} style={{ width: 'auto', marginBottom: '0' }} />
          <label style={{ margin: 0, cursor: 'pointer' }}>Pledge an Asset / Collateral to increase eligibility?</label>
        </div>

        {formData.hasAsset && (
          <>
            <div className="form-group">
              <label>Asset Type</label>
              <select name="assetType" value={formData.assetType} onChange={onChange}>
                {assetTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Asset Value (₹)</label>
              <input type="number" name="assetValue" value={formData.assetValue} onChange={onChange} required={formData.hasAsset} min="1000" />
            </div>
          </>
        )}

        <div style={{ gridColumn: '1 / -1' }}>
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Calculating...' : 'Calculate My Loan Amount'}
          </button>
        </div>
      </form>

      {result && (
        <div style={{ marginTop: '3rem', borderTop: '1px solid #581c87', paddingTop: '2rem' }}>
          {result.status === 'Rejected' ? (
            <div className="alert alert-danger">
              <strong>Application Rejected</strong><br />
              Reason: {result.reason}
            </div>
          ) : (
            <div>
              <div className="alert alert-success" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>Application Approved!</strong><br />
                  Based on your income, your Max Eligible EMI is <strong>₹{result.eligibleEMI.toLocaleString()}</strong>.
                </div>
              </div>
              
              <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Loan Amount You Can Get</h3>
              <div className="bank-grid">
                {result.offers?.map((offer, index) => {
                  const isBestOffer = index === 0;
                  const isHighestLoan = offer.maxLoanAmount === Math.max(...result.offers.map(o => o.maxLoanAmount));
                  
                  return (
                    <div key={offer.bankName} className="bank-card" style={isBestOffer ? { borderColor: '#34d399', boxShadow: '0 0 15px rgba(52, 211, 153, 0.2)' } : {}}>
                      <h4 style={{ color: 'var(--primary-accent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        {offer.bankName}
                        <div>
                          {isBestOffer && <span style={{ fontSize: '0.8rem', background: '#34d399', color: '#1a0b2e', padding: '2px 6px', borderRadius: '4px', marginLeft: '4px', fontWeight: 'bold' }}>🟢 Best</span>}
                          {!isBestOffer && isHighestLoan && <span style={{ fontSize: '0.8rem', background: '#3b82f6', color: '#fff', padding: '2px 6px', borderRadius: '4px', marginLeft: '4px' }}>🔵 Max</span>}
                          {offer.isAssetBacked && <span title="Approved based on provided collateral" style={{ fontSize: '0.8rem', background: '#f59e0b', color: '#fff', padding: '2px 6px', borderRadius: '4px', marginLeft: '4px', cursor: 'help' }}>🛡️ Collateral</span>}
                        </div>
                      </h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginTop: '0.5rem' }}>Interest Rate: <strong>{offer.interestRate}%</strong></p>
                      
                      <div style={{ marginTop: '1rem', borderTop: '1px solid #581c87', paddingTop: '0.5rem' }}>
                        {offer.emi ? (
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Required EMI:</span>
                            <strong>₹{offer.emi.toLocaleString()}</strong>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Yearly Interest:</span>
                            <strong>₹{offer.yearlyInterest.toLocaleString()}</strong>
                          </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Max Eligible Loan:</span>
                          <strong>₹{offer.maxLoanAmount.toLocaleString()}</strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Total Payable:</span>
                          <strong>₹{offer.totalPayable.toLocaleString()}</strong>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Evaluate;
