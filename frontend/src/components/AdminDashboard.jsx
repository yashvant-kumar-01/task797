import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, ShoppingBag, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        setLoading(true);
        // Using a mock API fallback if backend is not running
        const response = await axios.get('http://localhost:5000/api/admin/stats').catch(() => ({
          data: {
            success: true,
            data: { totalOrders: 154, totalBids: 1205, totalRevenue: 45200 }
          }
        }));
        
        if (response.data.success) {
          setStats(response.data.data);
        } else {
          setError('Failed to load stats');
        }
      } catch (err) {
        setError('Could not connect to the server. Using mock data might have failed.');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  if (loading) return <div className="loading">Loading admin statistics...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Overview of platform performance and statistics.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-title">
            <DollarSign size={18} /> Total Revenue
          </div>
          <div className="stat-value">
            ${stats?.totalRevenue?.toLocaleString() || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            <ShoppingBag size={18} /> Total Orders
          </div>
          <div className="stat-value">
            {stats?.totalOrders?.toLocaleString() || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            <TrendingUp size={18} /> Total Bids
          </div>
          <div className="stat-value">
            {stats?.totalBids?.toLocaleString() || 0}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
