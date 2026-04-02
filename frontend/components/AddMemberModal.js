import { useState } from 'react';

const API_BASE = 'http://localhost:8080';

const ROLES = ['Father', 'Mother', 'Son', 'Daughter', 'Grandfather', 'Grandmother', 'Uncle', 'Aunt'];

export default function AddMemberModal({ onClose, onSaved }) {
  const [form, setForm] = useState({
    name: '', role: 'Son', age: '', occupation: '', city: '', school: '', interests: '', notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/family`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, age: parseInt(form.age) || 0 }),
      });
      if (!res.ok) throw new Error('Failed to save member');
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Family Member</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input name="name" placeholder="Full name" required value={form.name} onChange={handleChange}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
          <select name="role" value={form.role} onChange={handleChange}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
          <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="occupation" placeholder="Occupation" value={form.occupation} onChange={handleChange}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="city" placeholder="City" value={form.city} onChange={handleChange}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="school" placeholder="School (if applicable)" value={form.school} onChange={handleChange}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="interests" placeholder="Interests (e.g. hiking, cooking)" value={form.interests} onChange={handleChange}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
          <textarea name="notes" placeholder="Notes / bio" value={form.notes} onChange={handleChange} rows={2}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex gap-2 justify-end mt-1">
            <button type="button" onClick={onClose}
              className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="bg-blue-600 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-blue-700 transition-colors disabled:opacity-50">
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
