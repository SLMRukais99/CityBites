import React from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import { logout, getToken } from '../../services/auth';
import AdminCategories from './Categories';
import AdminProducts from './Products';

export default function AdminDashboard() {
  const token = getToken();
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <aside className="md:col-span-1 border border-gray-800 p-4 rounded">
        <div className="mb-4 font-semibold">Admin Menu</div>
        <nav className="flex flex-col gap-2 text-sm">
          <Link to="/admin/dashboard" className="hover:underline">Overview</Link>
          <Link to="/admin/dashboard/categories" className="hover:underline">Categories</Link>
          <Link to="/admin/dashboard/products" className="hover:underline">Products</Link>
          <button onClick={() => { logout(); window.location.href = '/admin/login'; }} className="mt-4 px-3 py-1 border border-white rounded text-sm">Sign out</button>
        </nav>
      </aside>

      <section className="md:col-span-3 border border-gray-800 p-6 rounded">
        <h3 className="text-lg font-semibold mb-4">Welcome, Admin</h3>
        <p className="text-sm text-gray-300 mb-4">Token: <span className="break-all text-xs text-gray-400">{token ? token.slice(0,40) + '...' : 'none'}</span></p>

        <Routes>
          <Route index element={<div className="text-sm text-gray-300">Use the left menu to manage categories and products.</div>} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="products" element={<AdminProducts />} />
        </Routes>
      </section>
    </div>
  );
}