import { Link } from 'react-router-dom';

// The top navigation bar - kept minimal and clean
function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="logo-icon">✓</span>
        <span>
          Ziptrrip Todos
          <span className="navbar-subtitle" style={{ display: 'block' }}>
            Stay on top of things
          </span>
        </span>
      </Link>
    </nav>
  );
}

export default Navbar;
