import './ItemCard.css';

const PLACEHOLDER_IMAGE_URL = '/placeholder-item.svg';

export default function ItemCard({ item, onQuantityChange, onNotSureClick, onRemove, dragHandleProps }) {
  const handleProps = dragHandleProps ?? {};
  const isNotSure = item.isNotSure === true;

  const handleRemove = (e) => {
    e?.stopPropagation?.();
    onRemove?.(item.id);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) onQuantityChange(item.id, item.quantity - 1);
  };

  const handleIncrement = () => {
    onQuantityChange(item.id, item.quantity + 1);
  };

  const handleInputChange = (e) => {
    const v = parseInt(e.target.value, 10);
    if (!Number.isNaN(v) && v >= 1) onQuantityChange(item.id, v);
  };

  if (isNotSure) {
    return (
      <div className="item-card item-card-not-sure" onClick={onNotSureClick} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onNotSureClick()}>
        <span className="drag-handle" aria-hidden {...handleProps}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="5" cy="4" r="1.2"/><circle cx="11" cy="4" r="1.2"/><circle cx="5" cy="8" r="1.2"/><circle cx="11" cy="8" r="1.2"/><circle cx="5" cy="12" r="1.2"/><circle cx="11" cy="12" r="1.2"/></svg>
        </span>
        <div className="item-card-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <span className="item-name">Not sure</span>
        <div className="quantity-controls">
          <button type="button" className="qty-btn" onClick={(e) => { e.stopPropagation(); handleDecrement(); }} aria-label="Decrease quantity">−</button>
          <input type="number" id={`qty-${item.id}`} name={`qty-${item.id}`} className="qty-input" value={item.quantity} min={1} onChange={handleInputChange} onClick={(e) => e.stopPropagation()} aria-label="Quantity" />
          <button type="button" className="qty-btn qty-btn-plus" onClick={(e) => { e.stopPropagation(); handleIncrement(); }} aria-label="Increase quantity">+</button>
        </div>
        <button type="button" className="item-card-remove" onClick={handleRemove} aria-label="Remove item" title="Remove item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>
    );
  }

  return (
    <div className="item-card">
      <span className="drag-handle" aria-hidden {...handleProps}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="5" cy="4" r="1.2"/><circle cx="11" cy="4" r="1.2"/><circle cx="5" cy="8" r="1.2"/><circle cx="11" cy="8" r="1.2"/><circle cx="5" cy="12" r="1.2"/><circle cx="11" cy="12" r="1.2"/></svg>
      </span>
      <div className="item-image-wrap">
        <img
          src={item.imageUrl || PLACEHOLDER_IMAGE_URL}
          alt=""
          className="item-image"
        />
      </div>
      <span className="item-name">{item.name}</span>
      <div className="quantity-controls">
        <button type="button" className="qty-btn" onClick={handleDecrement} aria-label="Decrease quantity">−</button>
        <input type="number" id={`qty-${item.id}`} name={`qty-${item.id}`} className="qty-input" value={item.quantity} min={1} onChange={handleInputChange} aria-label="Quantity" />
        <button type="button" className="qty-btn qty-btn-plus" onClick={handleIncrement} aria-label="Increase quantity">+</button>
      </div>
      <button type="button" className="item-card-remove" onClick={handleRemove} aria-label="Remove item" title="Remove item">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
      </button>
    </div>
  );
}
