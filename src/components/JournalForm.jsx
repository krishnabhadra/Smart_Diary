import React, { useState, useEffect } from 'react';

// Mood options with emoji, label, and class key
const MOODS = [
  { value: 'happy', emoji: '😊', label: 'Happy' },
  { value: 'sad',   emoji: '😔', label: 'Sad'   },
  { value: 'angry', emoji: '😡', label: 'Angry' },
];

// ─── Helper: reading time estimate ──────────────────────────────────
function readingTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  // Average reading speed: ~200 words per minute
  const mins = Math.ceil(words / 200);
  return words === 0 ? null : mins === 1 ? '< 1 min read' : `${mins} min read`;
}

// ─── Helper: format today's date nicely ─────────────────────────────
function todayLabel() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });
}

// ─── JournalForm Component ───────────────────────────────────────────
function JournalForm({ onAdd }) {
  // Draft restored from localStorage on mount
  const [text, setText] = useState(() => {
    return localStorage.getItem('sd-draft') || '';
  });
  const [mood, setMood] = useState('happy');
  const [draftRestored, setDraftRestored] = useState(() => {
    // Show badge only if a non-empty draft was found
    return (localStorage.getItem('sd-draft') || '').length > 0;
  });

  // ── Auto-save draft to localStorage as user types ────────────────
  useEffect(() => {
    if (text) {
      localStorage.setItem('sd-draft', text);
    } else {
      localStorage.removeItem('sd-draft');
    }
  }, [text]);

  // Hide the "draft restored" badge once user starts editing fresh text
  const handleTextChange = (e) => {
    setText(e.target.value);
    if (draftRestored) setDraftRestored(false);
  };

  // ── Submission ───────────────────────────────────────────────────
  const handleSubmit = () => {
    if (!text.trim()) return; // Prevent empty submissions
    onAdd({ text, mood });
    setText('');                           // Clear textarea
    localStorage.removeItem('sd-draft');  // Clear saved draft
    setDraftRestored(false);
    setMood('happy');                      // Reset mood selector
  };

  // Submit on Ctrl+Enter for power users
  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') handleSubmit();
  };

  // ── Computed stats ───────────────────────────────────────────────
  const charCount  = text.length;
  const wordCount  = text.trim() ? text.trim().split(/\s+/).length : 0;
  const readTime   = readingTime(text);

  const selectedMood = MOODS.find(m => m.value === mood);

  return (
    <div className="journal-form">

      {/* Form header: title + today's date */}
      <div className="form-header">
        <span className="form-title">✍️ Today's entry</span>
        {draftRestored && (
          <span className="draft-badge">📄 Draft restored</span>
        )}
        <span className="form-date-hint">{todayLabel()}</span>
      </div>

      {/* Textarea for writing the journal entry */}
      <textarea
        className="journal-textarea"
        placeholder="What's on your mind today? Write freely…"
        value={text}
        onChange={handleTextChange}
        onKeyDown={handleKeyDown}
        rows={5}
        aria-label="Journal entry text"
      />

      {/* Live preview of typed text */}
      {text.trim() && (
        <div className="live-preview">
          <p className="preview-label">Preview</p>
          <p className="preview-text">{text}</p>
        </div>
      )}

      {/* Bottom row: mood selector + stats + submit */}
      <div className="form-meta-row">

        {/* Mood dropdown */}
        <select
          className="mood-select"
          value={mood}
          onChange={e => setMood(e.target.value)}
          aria-label="Select mood"
        >
          {MOODS.map(m => (
            <option key={m.value} value={m.value}>
              {m.emoji} {m.label}
            </option>
          ))}
        </select>

        {/* Character / word / reading time stats */}
        {text.length > 0 && (
          <div className="text-stats">
            <span>{charCount} chars · {wordCount} words</span>
            {readTime && <span>{readTime}</span>}
          </div>
        )}

        {/* Submit button — disabled when empty */}
        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={!text.trim()}
          title="Save entry (Ctrl+Enter)"
        >
          {selectedMood?.emoji} Save Entry
        </button>
      </div>
    </div>
  );
}

export default JournalForm;