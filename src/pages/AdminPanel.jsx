import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import AdminRoute from '../components/AdminRoute';

export default function AdminPanel() {
  return (
    <div className="bg-black text-white min-h-[60vh] rounded border border-gray-800 p-6">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Admin Area</h2>
          <nav className="space-x-3 text-sm">
            <Link to="/admin/login" className="hover:underline">Login</Link>
            <Link to="/admin/dashboard" className="hover:underline">Dashboard</Link>
          </nav>
        </header>

        <Routes>
          <Route path="login" element={<AdminLogin />} />
          <Route path="dashboard/*" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        </Routes>
      </div>
    </div>
  );
}