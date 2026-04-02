import React, { useState, useEffect } from 'react';
import './App.css';
import JournalForm from './components/JournalForm';
import JournalList from './components/JournalList';

function App() {
  // ── Dark / Light mode ──────────────────────────────────────────
  const [dark, setDark] = useState(() => {
    // Persist theme preference in localStorage
    return localStorage.getItem('sd-theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('sd-theme', dark ? 'dark' : 'light');
  }, [dark]);

  // ── Entries state ──────────────────────────────────────────────
  // Load saved entries from localStorage on first render
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem('sd-entries');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Keep localStorage in sync whenever entries change
  useEffect(() => {
    localStorage.setItem('sd-entries', JSON.stringify(entries));
  }, [entries]);

  // ── Search / filter ────────────────────────────────────────────
  const [search, setSearch] = useState('');

  // Filter entries by search text (case-insensitive)
  const filtered = entries.filter(e =>
    e.text.toLowerCase().includes(search.toLowerCase())
  );

  // ── Add a new entry ────────────────────────────────────────────
  const handleAdd = ({ text, mood }) => {
    const entry = {
      id:        Date.now(),          // unique id based on timestamp
      text:      text.trim(),
      mood,
      timestamp: new Date().toISOString(),
    };
    // Prepend so newest appears first
    setEntries(prev => [entry, ...prev]);
  };

  // ── Delete an entry ────────────────────────────────────────────
  const handleDelete = (id) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className={`app${dark ? ' dark' : ''}`}>
      {/* ── Sticky Header ─────────────────────────────────────── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            {/* Swaying flower decoration */}
            <span className="brand-flower">🌸</span>
            <div className="brand-text">
              <span className="brand-title">Smart Diary</span>
              <span className="brand-subtitle">your private garden of thoughts</span>
            </div>
          </div>

          <div className="header-controls">
            {/* Dark / Light toggle */}
            <button
              className="theme-toggle"
              onClick={() => setDark(d => !d)}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label="Toggle theme"
            >
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Content ──────────────────────────────────────── */}
      <main className="main-content">

        {/* Search bar */}
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search your memories…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search entries"
          />
          {search && (
            <button
              className="search-clear"
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* Journal entry form */}
        <JournalForm onAdd={handleAdd} />

        {/* List of journal entries */}
        <JournalList
          entries={filtered}
          onDelete={handleDelete}
          isFiltered={search.length > 0}
          totalCount={entries.length}
        />
      </main>
    </div>
  );
}

export default App;