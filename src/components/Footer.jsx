import './Footer.css';

export default function Footer({ onCancel, onSubmit }) {
  return (
    <footer className="footer">
      <div className="footer-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn btn-primary" onClick={onSubmit}>
          Submit
        </button>
      </div>
    </footer>
  );
}
