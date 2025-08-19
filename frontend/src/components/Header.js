import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <h1>LiveSitter</h1>
        </Link>
        <nav className="nav">
          <ul>
            <li>
              <Link to="/">Livestream</Link>
            </li>
            <li>
              <Link to="/overlays">Overlay Manager</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
