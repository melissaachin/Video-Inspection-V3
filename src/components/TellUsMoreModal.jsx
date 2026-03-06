import { useState, useEffect } from 'react';
import './NotSureModal.css';

const OPTIONS = [
  { id: 'basket-shuffle', label: 'Basket shuffle' },
  { id: 'cart-moving', label: 'Cart moving' },
  { id: 'cart-nested', label: 'Cart nested in basket' },
  { id: 'no-activity', label: 'No activity at all' },
  { id: 'resting-hand', label: 'Resting hand on cart' },
  { id: 'shopper-movement', label: 'Shopper movement' },
  { id: 'other', label: 'Other' },
];

export default function TellUsMoreModal({ isOpen, onClose, onSubmit }) {
  const [selected, setSelected] = useState({});
  const [explain, setExplain] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setSelected({});
      setExplain('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleToggle = (id) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = () => {
    onSubmit({ selected, explain });
    onClose();
  };

  const showOther = selected['other'] === true;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-labelledby="tell-us-more-title" aria-modal="true">
        <h2 id="tell-us-more-title" className="modal-title">Can you tell us more?</h2>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
        <div className="modal-body">
          {OPTIONS.map((opt) => (
            <label key={opt.id} className="checkbox-label">
              <input
                type="checkbox"
                checked={selected[opt.id] === true}
                onChange={() => handleToggle(opt.id)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
          {showOther && (
            <>
              <label className="explain-label">Explain</label>
              <textarea
                className="modal-textarea"
                placeholder="Describe what you observed..."
                value={explain}
                onChange={(e) => setExplain(e.target.value)}
                rows={3}
              />
            </>
          )}
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button type="button" className="btn btn-primary" onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
}
