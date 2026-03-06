import { useState, useEffect } from 'react';
import './NotSureModal.css';

export default function NotSureModal({ isOpen, onClose, onSubmit }) {
  const [videoUnclear, setVideoUnclear] = useState(false);
  const [cameraBlocked, setCameraBlocked] = useState(false);
  const [explain, setExplain] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setVideoUnclear(false);
      setCameraBlocked(false);
      setExplain('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    onSubmit({ videoUnclear, cameraBlocked, explain });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-labelledby="modal-title" aria-modal="true">
        <h2 id="modal-title" className="modal-title">Why are you not sure?</h2>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
        <div className="modal-body">
          <label className="checkbox-label">
            <input type="checkbox" checked={videoUnclear} onChange={(e) => setVideoUnclear(e.target.checked)} />
            <span>Video unclear</span>
          </label>
          <label className="checkbox-label">
            <input type="checkbox" checked={cameraBlocked} onChange={(e) => setCameraBlocked(e.target.checked)} />
            <span>Camera blocked</span>
          </label>
          <label className="explain-label">
            Explain (optional)
          </label>
          <textarea
            className="modal-textarea"
            placeholder="Describe what you observed..."
            value={explain}
            onChange={(e) => setExplain(e.target.value)}
            rows={3}
          />
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button type="button" className="btn btn-primary" onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
}
