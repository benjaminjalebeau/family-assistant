import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const API_BASE = 'http://localhost:8080';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function sendMessage(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
      });
      if (!res.ok) throw new Error('Request failed');
      const reply = await res.text();
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
      setHistory((prev) => [
        ...prev,
        { role: 'user', content: text },
        { role: 'assistant', content: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Something went wrong. Is the backend running?' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Chat</h1>
        <Link
          href="/"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Family
        </Link>
      </header>

      <main className="flex-1 flex flex-col max-w-2xl w-full mx-auto px-6 py-6">
        <div className="flex-1 flex flex-col gap-3 overflow-y-auto mb-4">
          {messages.length === 0 && (
            <p className="text-gray-400 text-sm text-center mt-10">
              Send a message to get started.
            </p>
          )}
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`max-w-sm px-4 py-3 rounded-2xl text-sm ${
                msg.role === 'user'
                  ? 'self-end bg-blue-600 text-white'
                  : 'self-start bg-white text-gray-800 border border-gray-200 shadow-sm'
              }`}
            >
              {msg.text}
            </div>
          ))}
          {loading && (
            <div className="self-start bg-white border border-gray-200 shadow-sm px-4 py-3 rounded-2xl text-sm text-gray-400">
              Thinking...
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={sendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            disabled={loading}
            className="flex-1 rounded-xl border border-gray-300 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-blue-600 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </main>
    </div>
  );
}
