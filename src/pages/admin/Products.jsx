import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { getFullImageUrl } from '../../services/getFullImageUrl';

const defaultSizes = ['S','M','L','XL'];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', price: '', discount_price: '', category_id: '', sizes: [], customSizes: '' });
  const [imageFile, setImageFile] = useState(null);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchAll(); }, []);

  function fetchAll() {
    api.get('/products').then(r => setProducts(r.data || []));
    api.get('/categories').then(r => setCategories(r.data || []));
  }

  function toggleSize(size) {
    setForm(f => {
      const has = f.sizes.includes(size);
      return { ...f, sizes: has ? f.sizes.filter(s => s !== size) : [...f.sizes, size] };
    });
  }

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('price', form.price);
      if (form.discount_price) fd.append('discount_price', form.discount_price);
      fd.append('category_id', form.category_id);
      const custom = form.customSizes.split(',').map(s => s.trim()).filter(Boolean);
      const sizes = [...form.sizes, ...custom];
      fd.append('sizes', JSON.stringify(sizes));
      if (imageFile) fd.append('image', imageFile);

      if (editing) {
        await api.put(`/products/${editing.id}`, fd);
      } else {
        await api.post('/products', fd);
      }
      setForm({ title: '', description: '', price: '', discount_price: '', category_id: '', sizes: [], customSizes: '' });
      setImageFile(null);
      setEditing(null);
      fetchAll();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error saving product');
    } finally { setLoading(false); }
  }

  function onEdit(p) {
    setEditing(p);
    setForm({
      title: p.title,
      description: p.description || '',
      price: p.price,
      discount_price: p.discount_price || '',
      category_id: p.category_id || '',
      sizes: Array.isArray(p.sizes) ? p.sizes.filter(s => defaultSizes.includes(s)) : [],
      customSizes: Array.isArray(p.sizes) ? p.sizes.filter(s => !defaultSizes.includes(s)).join(',') : ''
    });
    setImageFile(null);
  }

  async function onDelete(id) {
    if (!confirm('Delete product?')) return;
    await api.delete(`/products/${id}`);
    fetchAll();
  }

  return (
    <div>
      <h4 className="text-lg font-semibold mb-4">Manage Products</h4>

      {loading && <div className="text-sm text-gray-400 mb-3">Saving…</div>}

      <form onSubmit={submit} className="mb-6 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-gray-300">Title</label>
            <input
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300">Category</label>
            <select
              value={form.category_id}
              onChange={e => setForm({ ...form, category_id: e.target.value })}
              className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded"
              required
              disabled={loading}
            >
              <option value="">Select</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-300">Description</label>
          <textarea
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded"
            rows={3}
            disabled={loading}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-gray-300">Price</label>
            <input
              value={form.price}
              onChange={e => setForm({ ...form, price: e.target.value })}
              className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300">Discount Price (optional)</label>
            <input
              value={form.discount_price}
              onChange={e => setForm({ ...form, discount_price: e.target.value })}
              className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded"
              disabled={loading}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-300">Sizes</label>
          <div className="flex gap-2 mt-2">
            {defaultSizes.map(s => (
              <label key={s} className="inline-flex items-center gap-2">
                <input type="checkbox" checked={form.sizes.includes(s)} onChange={() => toggleSize(s)} disabled={loading} />
                <span className="text-sm">{s}</span>
              </label>
            ))}
          </div>
          <div className="mt-2 text-sm text-gray-400">Custom sizes (numbers) — comma separated</div>
          <input
            value={form.customSizes}
            onChange={e => setForm({ ...form, customSizes: e.target.value })}
            placeholder="e.g. 30,31,32"
            className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300">Image</label>
          <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="mt-1" disabled={loading} />
          <div className="text-sm text-gray-400 mt-1">Upload a product image. If left empty while editing, previous image will remain.</div>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="px-4 py-2 bg-white text-black rounded" disabled={loading}>
            {loading ? 'Saving…' : (editing ? 'Update' : 'Create')}
          </button>
          {editing && <button type="button" onClick={() => { setEditing(null); setForm({ title: '', description: '', price: '', discount_price: '', category_id: '', sizes: [], customSizes: '' }); setImageFile(null); }} className="px-3 py-2 border border-gray-700 rounded" disabled={loading}>Cancel</button>}
        </div>
      </form>

      <div>
        <h5 className="text-sm text-gray-300 mb-2">Products</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(p => (
            <div key={p.id} className="p-3 border border-gray-800 rounded bg-[#080808]">
              <img src={getFullImageUrl(p.image_url) || '/product-placeholder.jpg'} alt={p.title} className="w-full h-48 object-cover rounded" />
              <div className="mt-2 flex items-center justify-between">
                <div>
                  <div className="font-medium">{p.title}</div>
                  <div className="text-sm text-gray-400">${p.discount_price || p.price}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onEdit(p)} className="px-2 py-1 border border-gray-700 rounded text-sm" disabled={loading}>Edit</button>
                  <button onClick={() => onDelete(p.id)} className="px-2 py-1 border border-red-600 rounded text-sm text-red-400" disabled={loading}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}