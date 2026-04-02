import { useEffect, useState } from 'react';
import Link from 'next/link';
import FamilyCard from '../components/FamilyCard';
import AddMemberModal from '../components/AddMemberModal';
import GenerateModal from '../components/GenerateModal';

const API_BASE = 'http://localhost:8080';

export default function Home() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [showGenerate, setShowGenerate] = useState(false);

  function fetchMembers() {
    setLoading(true);
    fetch(`${API_BASE}/api/family`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch family members');
        return res.json();
      })
      .then(setMembers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchMembers();
  }, []);

  function handleSaved() {
    setShowAdd(false);
    setShowGenerate(false);
    fetchMembers();
  }

  async function handleDelete(id) {
    await fetch(`${API_BASE}/api/family/${id}`, { method: 'DELETE' });
    fetchMembers();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Family Assistant</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowAdd(true)}
            className="text-sm font-medium border border-gray-300 rounded-xl px-4 py-2 hover:bg-gray-50 transition-colors">
            + Add Member
          </button>
          <button onClick={() => setShowGenerate(true)}
            className="text-sm font-medium border border-blue-500 text-blue-600 rounded-xl px-4 py-2 hover:bg-blue-50 transition-colors">
            Generate with AI
          </button>
          <Link href="/chat"
            className="bg-blue-600 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-blue-700 transition-colors">
            Chat
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-10">
        <h2 className="text-xl font-semibold text-gray-700 mb-6">
          Family Members {!loading && `(${members.length})`}
        </h2>

        {loading && <p className="text-gray-400 text-sm">Loading...</p>}
        {error && <p className="text-red-500 text-sm">Error: {error}</p>}

        {!loading && !error && members.length === 0 && (
          <p className="text-gray-400 text-sm">No family members yet. Add one or generate with AI.</p>
        )}

        {!loading && !error && (
          <div className="flex flex-col gap-4">
            {members.map((member) => (
              <FamilyCard key={member.id} member={member} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>

      {showAdd && <AddMemberModal onClose={() => setShowAdd(false)} onSaved={handleSaved} />}
      {showGenerate && <GenerateModal onClose={() => setShowGenerate(false)} onSaved={handleSaved} />}
    </div>
  );
}
