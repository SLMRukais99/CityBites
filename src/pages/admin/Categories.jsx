import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { getFullImageUrl } from '../../services/getFullImageUrl';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchCats(); }, []);

  function fetchCats() {
    api.get('/categories').then(r => setCategories(r.data || []));
  }

  async function uploadFile(file) {
    const fd = new FormData();
    fd.append('file', file);
    const res = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    return res.data.url;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      let url = imageUrl;
      if (imageFile) {
        url = await uploadFile(imageFile);
      }
      if (editing) {
        await api.put(`/categories/${editing.id}`, { name, image_url: url });
      } else {
        await api.post('/categories', { name, image_url: url });
      }
      setName(''); setImageFile(null); setImageUrl(''); setEditing(null);
      fetchCats();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error');
    } finally { setLoading(false); }
  }

  function onEdit(cat) {
    setEditing(cat);
    setName(cat.name);
    setImageUrl(cat.image_url || '');
  }

  async function onDelete(id) {
    if (!confirm('Delete category?')) return;
    setLoading(true);
    try {
      await api.delete(`/categories/${id}`);
      fetchCats();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error deleting');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h4 className="text-lg font-semibold mb-4">Manage Categories</h4>

      {loading && <div className="text-sm text-gray-400 mb-3">Saving…</div>}

      <form onSubmit={onSubmit} className="mb-6 space-y-3">
        <div>
          <label className="block text-sm text-gray-300">Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300">Image (file)</label>
          <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="mt-1" disabled={loading} />
          <div className="text-sm text-gray-400 mt-1">Or paste an image URL:</div>
          <input
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
            placeholder="https://..."
            className="w-full mt-1 px-3 py-2 bg-[#0b0b0b] border border-gray-700 rounded"
            disabled={loading}
          />
        </div>

        {/* preview of selected/edited image */}
        {(imageFile || imageUrl) && (
          <div className="mt-2">
            <div className="text-sm text-gray-400 mb-1">Preview</div>
            <img
              src={imageFile ? URL.createObjectURL(imageFile) : getFullImageUrl(imageUrl)}
              alt="preview"
              className="w-48 h-24 object-cover rounded"
            />
          </div>
        )}

        <div className="flex gap-3">
          <button type="submit" className="px-4 py-2 bg-white text-black rounded" disabled={loading}>
            {loading ? 'Saving…' : (editing ? 'Update' : 'Create')}
          </button>
          {editing && (
            <button
              type="button"
              onClick={() => { setEditing(null); setName(''); setImageUrl(''); setImageFile(null); }}
              className="px-3 py-2 border border-gray-700 rounded"
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div>
        <h5 className="text-sm text-gray-300 mb-2">Existing</h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map(c => (
            <div key={c.id} className="p-3 border border-gray-800 rounded bg-[#080808]">
              <img src={getFullImageUrl(c.image_url) || '/category-placeholder.jpg'} alt={c.name} className="w-full h-36 object-cover rounded" />
              <div className="mt-2 flex items-center justify-between">
                <div className="font-medium">{c.name}</div>
                <div className="flex gap-2">
                  <button onClick={() => onEdit(c)} className="px-2 py-1 border border-gray-700 rounded text-sm" disabled={loading}>Edit</button>
                  <button onClick={() => onDelete(c.id)} className="px-2 py-1 border border-red-600 rounded text-sm text-red-400" disabled={loading}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}