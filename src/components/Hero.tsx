import React from 'react';

export default function Hero({ t }) {
  return (
    <div className="hero">
      <p className="desc">{t.desc}</p>
      <div className="hero-bottom">
        <div className="stat">
          <b>05+</b>
          <small>{t.years}</small>
        </div>
        <div className="stat">
          <b>PROJECTS</b>
          <small>10+ Ended projects</small>
        </div>
      </div>
    </div>
  );
}
