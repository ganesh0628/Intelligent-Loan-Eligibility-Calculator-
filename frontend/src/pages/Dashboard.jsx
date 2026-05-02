import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { token, user } = useContext(AuthContext);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/applications/history', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        setHistory(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [token]);

  // Use array reduce to find total approved applications
  const totalApproved = history.reduce((acc, app) => acc + (app.status === 'Approved' ? 1 : 0), 0);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '1rem' }}>Welcome back, {user?.name}</h2>
      
      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Total Applications</h3>
          <div className="value">{history.length}</div>
        </div>
        <div className="stat-card">
          <h3>Approved Loans</h3>
          <div className="value">{totalApproved}</div>
        </div>
        <div className="stat-card">
          <h3>Rejected Loans</h3>
          <div className="value">{history.length - totalApproved}</div>
        </div>
      </div>

      <div className="panel panel-large" style={{ marginTop: '2rem' }}>
        <h3>Application History</h3>
        {history.length === 0 ? (
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>No applications found. Check your eligibility now!</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Required Loan</th>
                <th>Purpose</th>
                <th>Type/Tenure</th>
                <th>CIBIL</th>
                <th>Status</th>
                <th>Bank Offers</th>
              </tr>
            </thead>
            <tbody>
              {history.map(app => (
                <tr key={app._id}>
                  <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                  <td>{app.requiredLoanAmount ? `₹${app.requiredLoanAmount.toLocaleString()}` : '-'}</td>
                  <td>{app.loanPurpose || '-'}</td>
                  <td>
                    {app.loanType || 'EMI'} ({app.tenureYears || 5}Y)
                    {app.hasAsset && <span title={`Collateral: ₹${app.assetValue?.toLocaleString()}`} style={{marginLeft: '4px'}}>🛡️</span>}
                  </td>
                  <td>{app.cibilScore}</td>
                  <td>
                    <span className={`status-badge ${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>
                    {app.status === 'Approved' ? (app.bankOffers?.length || app.matchedBanks?.length || 0) : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
