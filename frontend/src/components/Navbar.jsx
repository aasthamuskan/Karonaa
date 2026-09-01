import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link to="/" className="navbar-brand" aria-label="Ziptrrip Todos home">
        <span className="navbar-wordmark">Ziptrrip</span>
        <span className="navbar-sub">Todos</span>
      </Link>
    </nav>
  );
}

export default Navbar;
