import React, { useState } from 'react';

// ─── Mood configuration ──────────────────────────────────────────────
const MOOD_CONFIG = {
  happy: { emoji: '😊', label: 'Happy', className: 'mood-happy', cardClass: 'card-happy' },
  sad:   { emoji: '😔', label: 'Sad',   className: 'mood-sad',   cardClass: 'card-sad'   },
  angry: { emoji: '😡', label: 'Angry', className: 'mood-angry', cardClass: 'card-angry' },
};

// ─── Helper: format a stored ISO timestamp into a readable string ────
function formatDate(iso) {
  const d = new Date(iso);
  const date = d.toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
  const time = d.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit',
  });
  return `${date} · ${time}`;
}

// ─── Helper: word count & reading time ──────────────────────────────
function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function readTime(text) {
  const w = wordCount(text);
  return w === 0 ? null : `~${Math.ceil(w / 200)} min read`;
}

// ─── JournalCard Component ───────────────────────────────────────────
function JournalCard({ entry, onDelete }) {
  // Long entries are collapsed by default (> 4 lines handled via CSS)
  const [expanded, setExpanded] = useState(false);

  const mood    = MOOD_CONFIG[entry.mood] || MOOD_CONFIG.happy;
  const isLong  = entry.text.split('\n').length > 4 || entry.text.length > 300;
  const words   = wordCount(entry.text);
  const rt      = readTime(entry.text);

  return (
    <article className={`journal-card ${mood.cardClass}`}>

      {/* ── Top row: mood badge + date + delete ─────────────────── */}
      <div className="card-top">
        <span className={`card-mood-badge ${mood.className}`}>
          {mood.emoji} {mood.label}
        </span>

        <span className="card-date">{formatDate(entry.timestamp)}</span>

        {/* Delete button (visible on card hover via CSS) */}
        <button
          className="delete-btn"
          onClick={() => onDelete(entry.id)}
          title="Delete this entry"
          aria-label="Delete entry"
        >
          🗑
        </button>
      </div>

      {/* ── Entry text (collapsed or full) ──────────────────────── */}
      <p className={`card-text${isLong && !expanded ? ' collapsed' : ''}`}>
        {entry.text}
      </p>

      {/* Show "Read more / Show less" for long entries */}
      {isLong && (
        <button
          className="read-more-btn"
          onClick={() => setExpanded(e => !e)}
        >
          {expanded ? '↑ Show less' : '↓ Read more'}
        </button>
      )}

      {/* ── Footer: word count + reading time ───────────────────── */}
      <div className="card-footer">
        <span>{words} word{words !== 1 ? 's' : ''}</span>
        {rt && <span>{rt}</span>}
      </div>
    </article>
  );
}

export default JournalCard;