import React from "react";



export function StackPanel({ isOpen, onClose, t }) {
  return (
    <section
      className={`drawer-panel ${isOpen ? "open" : ""}`}
      aria-hidden={!isOpen}
    >
      <div className="panel-head">
        <span>TECHNICAL ARSENAL / STACK</span>
        <button className="close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="panel-content">
        <div className="panel-kicker">02 // TOOLKIT</div>
        <h2>{t.stackTitle}</h2>
        <div className="stack-list">
          <div className="stack-item">
            <div className="stack-item-head">Node.js</div>
            <small>TypeScript · REST · WebSockets · NestJS · ORM</small>
          </div>
          <div className="stack-item">
            <div className="stack-item-head">Python </div>{" "}
            <small>DRF · automation · APIs · Django</small>
          </div>
          <div className="stack-item">
            <div className="stack-item-head">PHP</div>{" "}
            <small>Backend · integrations · Laravel</small>
          </div>
          <div className="stack-item">
            <div className="stack-item-head">Go / C / C++ </div>
            <small>Systems · CLI · Backend · REST</small>
          </div>
          <div className="stack-item">
            <div className="stack-item-head">PostgreSQL / MySQL</div>
            <small>SQL · schema design</small>
          </div>
          <div className="stack-item">
            <div className="stack-item-head">MongoDB / Redis</div>
            <small>Storage · caching</small>
          </div>
          <div className="stack-item">
            <div className="stack-item-head">React / Next.js</div>
            <small>
              Frontend(not design) · API integration · Web applications
            </small>
          </div>
          <div className="stack-item">
            <div className="stack-item-head">Linux / Docker / Nginx</div>
            <small>Deploy · infrastructure</small>
          </div>
          <div className="stack-item">
            <div className="stack-item-head">Integration services</div>
            <small>
              Firebase · payment API · other API (ATOL,MoySklad,SMS,Maps)
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutPanel({ isOpen, onClose, t }) {
  return (
    <section
      className={`drawer-panel ${isOpen ? "open" : ""}`}
      aria-hidden={!isOpen}
    >
      <div className="panel-head">
        <span>OPERATOR PROFILE / INFO</span>
        <button className="close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="panel-content">
        <div className="panel-kicker">03 // PROFILE</div>
        <h2>{t.aboutTitle}</h2>
        <div className="about-grid">
          <div className="avatar">&lt;/&gt;</div>
          <div>
            <p>{t.aboutText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactPanel({ isOpen, onClose, t }) {
  return (
    <section
      className={`drawer-panel ${isOpen ? "open" : ""}`}
      aria-hidden={!isOpen}
    >
      <div className="panel-head">
        <span>OPEN CHANNEL / CONTACT</span>
        <button className="close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="panel-content">
        <div className="panel-kicker">04 // ESTABLISH CONNECTION</div>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <div className="contact-list">
          <a
            className="contact-link"
            href="https://t.me/NullExc"
            target="_blank"
            rel="noopener noreferrer"
          >
            TELEGRAM <b>↗</b>
          </a>
          <a className="contact-link" href="terminal3net@gmail.com">
            EMAIL <b>↗</b>
          </a>
          <a className="contact-link" href="https://kwork.ru/user/terminal3net">
            KWORK <b>↗</b>
          </a>
          <a
            className="contact-link"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB / GITLAB <b>↗</b>
          </a>
        </div>
      </div>
    </section>
  );
}
