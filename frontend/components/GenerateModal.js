import { useState } from 'react';

const API_BASE = 'http://localhost:8080';

export default function GenerateModal({ onClose, onSaved }) {
  const [count, setCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/family/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count }),
      });
      if (!res.ok) throw new Error('Generation failed');
      onSaved();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Generate with AI</h2>
        <p className="text-sm text-gray-500 mb-4">
          Groq will generate fake family members and add them to the database.
        </p>
        <div className="flex items-center gap-3 mb-4">
          <label className="text-sm text-gray-700">How many?</label>
          <input
            type="number"
            min={1}
            max={20}
            value={count}
            onChange={(e) => setCount(Math.min(20, Math.max(1, parseInt(e.target.value) || 1)))}
            className="w-20 border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {loading && (
          <p className="text-sm text-blue-500 mb-3">Generating... this may take a few seconds.</p>
        )}
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} disabled={loading}
            className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2 disabled:opacity-50">
            Cancel
          </button>
          <button onClick={handleGenerate} disabled={loading}
            className="bg-blue-600 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-blue-700 transition-colors disabled:opacity-50">
            {loading ? 'Generating...' : 'Generate'}
          </button>
        </div>
      </div>
    </div>
  );
}
