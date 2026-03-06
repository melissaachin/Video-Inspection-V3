import './ShortcutsModal.css';

export default function ShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop shortcuts-modal-backdrop" onClick={onClose} role="presentation">
      <div className="shortcuts-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-labelledby="shortcuts-title" aria-modal="true">
        <h2 id="shortcuts-title" className="shortcuts-modal-title">Shortcuts</h2>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
        <div className="shortcuts-modal-body">
          <section className="shortcuts-section">
            <h3 className="shortcuts-section-title">Video Queue</h3>
            <div className="shortcuts-row"><span>Set queue open</span><kbd>O</kbd></div>
            <div className="shortcuts-row"><span>Set queue closed</span><kbd>C</kbd></div>
          </section>
          <section className="shortcuts-section">
            <h3 className="shortcuts-section-title">Items</h3>
            <div className="shortcuts-row"><span>Add item</span><kbd>A</kbd></div>
            <div className="shortcuts-row"><span>Remove item</span><kbd>R</kbd></div>
            <div className="shortcuts-row"><span>Increase quantity</span><kbd>→</kbd></div>
            <div className="shortcuts-row"><span>Decrease quantity</span><kbd>←</kbd></div>
            <div className="shortcuts-row"><span>Navigate items</span><kbd>↑</kbd> <kbd>↓</kbd></div>
          </section>
          <section className="shortcuts-section">
            <h3 className="shortcuts-section-title">Search</h3>
            <div className="shortcuts-row"><span>Focus items added search</span><kbd>⌃</kbd> <kbd>F</kbd></div>
            <div className="shortcuts-row"><span>Focus items removed search</span><kbd>⌃</kbd> <kbd>G</kbd></div>
          </section>
          <section className="shortcuts-section">
            <h3 className="shortcuts-section-title">Navigation</h3>
            <div className="shortcuts-row"><span>Switch between panels</span><kbd>⌃</kbd> <kbd>`</kbd></div>
            <div className="shortcuts-row"><span>Move between items</span><kbd>↑</kbd> <kbd>↓</kbd></div>
            <div className="shortcuts-row"><span>Navigate dropdown options</span><kbd>↑</kbd> <kbd>↓</kbd></div>
            <div className="shortcuts-row"><span>Open dropdown</span><kbd>⌃</kbd> <span className="shortcuts-or">or</span> <kbd>Space</kbd></div>
            <div className="shortcuts-row"><span>Confirm selection</span><kbd>⌃</kbd></div>
            <div className="shortcuts-row"><span>Close dropdown</span><kbd>Esc</kbd></div>
          </section>
          <section className="shortcuts-section">
            <h3 className="shortcuts-section-title">Global</h3>
            <div className="shortcuts-row"><span>Apply changes</span><kbd>A</kbd></div>
            <div className="shortcuts-row"><span>Cancel</span><kbd>Esc</kbd></div>
            <div className="shortcuts-row"><span>Show this reference</span><kbd>?</kbd></div>
          </section>
        </div>
        <div className="shortcuts-modal-actions">
          <button type="button" className="btn btn-primary shortcuts-done-btn" onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  );
}
