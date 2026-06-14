import { Link } from 'react-router-dom';
import { useState } from 'react';

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navigation">
      <Link to="/create" className="nav-button">
        Create Task
      </Link>
      <div className="nav-menu">
        <button
          type="button"
          className="nav-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Menu
        </button>
        {menuOpen && (
          <div className="nav-dropdown">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link to="/deleted" onClick={() => setMenuOpen(false)}>
              Deleted
            </Link>
            <Link to="/completed" onClick={() => setMenuOpen(false)}>
              Completed
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navigation;
