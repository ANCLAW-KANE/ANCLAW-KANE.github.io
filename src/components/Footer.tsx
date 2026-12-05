import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <div className="footer-tape"></div>
      <footer>
        <span>© {currentYear} KANE_DEV // ALL SYSTEMS NOMINAL</span>
      </footer>
    </>
  );
}
