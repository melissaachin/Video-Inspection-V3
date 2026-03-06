import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <span className="logo-text">caper.</span>
        <span className="logo-dot" aria-hidden>c</span>
        <span className="nav-item nav-active">Retailer Tools</span>
      </div>
      <div className="header-right">
        <span className="user-menu">Full Name</span>
        <svg className="chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </header>
  );
}
