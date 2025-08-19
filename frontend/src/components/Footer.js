import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} LiveSitter - RTSP Livestream with Overlay Manager</p>
      </div>
    </footer>
  );
};

export default Footer;
