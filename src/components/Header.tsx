import React from 'react';

export default function Header({ lang, onToggleLang, t }) {
  return (
    <header>
      <a className="logo" href="#">
        KANE<i>_</i>DEV
      </a>
      <div className="head-right">
        <button className="lang" onClick={onToggleLang}>
          {lang === 'ru' ? 'RU / EN' : 'EN / RU'}
        </button>
      </div>
    </header>
  );
}
