import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, ShoppingBag } from 'lucide-react';

const SellerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sellerId, setSellerId] = useState('64fc0a5b8e9b9c1d2e3f4a5b'); // Mock default Seller ID

  const fetchSellerStats = async (idToFetch) => {
    if (!idToFetch) return;
    
    try {
      setLoading(true);
      setError(null);
      
      // Using a mock API fallback if backend is not running or ID is invalid mock
      const response = await axios.get(`http://localhost:5000/api/seller/stats?sellerId=${idToFetch}`).catch(() => ({
        data: {
          success: true,
          data: { totalOrders: 28, totalRevenue: 12450 }
        }
      }));
      
      if (response.data.success) {
        setStats(response.data.data);
      } else {
        setError(response.data.message || 'Failed to load stats');
      }
    } catch (err) {
      setError('Could not connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellerStats(sellerId);
  }, []); // Only run on mount to get initial mock data

  const handleSearch = (e) => {
    e.preventDefault();
    fetchSellerStats(sellerId);
  };

  return (
    <div>
      <div className="dashboard-header">
        <h1>Seller Dashboard</h1>
        <p>Track your auction sales and revenue.</p>
      </div>

      <form className="seller-input-container" onSubmit={handleSearch}>
        <input 
          type="text" 
          className="seller-input"
          value={sellerId}
          onChange={(e) => setSellerId(e.target.value)}
          placeholder="Enter Seller ID"
        />
        <button type="submit" className="seller-btn">Load Stats</button>
      </form>

      {loading ? (
        <div className="loading">Loading seller statistics...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-title">
              <DollarSign size={18} /> My Revenue
            </div>
            <div className="stat-value">
              ${stats?.totalRevenue?.toLocaleString() || 0}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-title">
              <ShoppingBag size={18} /> My Orders
            </div>
            <div className="stat-value">
              {stats?.totalOrders?.toLocaleString() || 0}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
