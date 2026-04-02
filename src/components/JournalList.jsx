import React from 'react';
import JournalCard from './JournalCard';

// ─── JournalList Component ───────────────────────────────────────────
// Displays the list of journal entries in reverse-chronological order
// (entries are already pre-sorted newest-first from App.js)
function JournalList({ entries, onDelete, isFiltered, totalCount }) {
  return (
    <section>

      {/* Section heading with count */}
      {totalCount > 0 && (
        <div className="section-header">
          <h2 className="section-title">
            {isFiltered ? 'Search results' : 'My Journal'}
          </h2>
          <span className="entry-count">
            {isFiltered
              ? `${entries.length} of ${totalCount} entries`
              : `${totalCount} entr${totalCount === 1 ? 'y' : 'ies'}`}
          </span>
        </div>
      )}

      {/* Empty state — shown when no entries exist or search has no match */}
      {entries.length === 0 && (
        <div className="empty-state">
          {isFiltered ? (
            <>
              <span className="empty-flower">🔍</span>
              <p className="empty-title">No results found</p>
              <p className="empty-sub">
                Try a different keyword to find your entries.
              </p>
            </>
          ) : (
            <>
              <span className="empty-flower">🌸</span>
              <p className="empty-title">Your diary awaits</p>
              <p className="empty-sub">
                Write your first entry above. Every great story starts with
                a single line.
              </p>
            </>
          )}
        </div>
      )}

      {/* Entries list */}
      {entries.length > 0 && (
        <div className="journal-list">
          {entries.map(entry => (
            <JournalCard
              key={entry.id}
              entry={entry}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default JournalList;