import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import AdminDashboard from './components/AdminDashboard';
import SellerDashboard from './components/SellerDashboard';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav>
          <NavLink to="/admin" className={({ isActive }) => isActive ? 'active' : ''}>
            Admin Dashboard
          </NavLink>
          <NavLink to="/seller" className={({ isActive }) => isActive ? 'active' : ''}>
            Seller Dashboard
          </NavLink>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/admin" replace />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/seller" element={<SellerDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
