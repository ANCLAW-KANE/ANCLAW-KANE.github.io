import React from "react";

export default function OrbitalNavigation({ activePanel, onTogglePanel, t }) {
  const items = [
    { id: "projects", index: "01", label: t.projects },
    { id: "stack", index: "02", label: t.stack },
    { id: "about", index: "03", label: t.about },
    { id: "contact", index: "04", label: t.contact },
  ];

  return (
    <div className="orbital-nav">
      <div className="orbital-ring ring-one" />
      <div className="orbital-ring ring-two" />

      <div className="orbital-core">K/DEV</div>

      {items.map((item, index) => {
        const isOpen = activePanel === item.id;

        return (
          <div key={item.id} className={`orbit-item orbit-item-${index + 1}`}>
            <div className="orbit-position">
              <button
                className={`orbital-sphere ${isOpen ? "active" : ""}`}
                aria-expanded={isOpen}
                onClick={() => onTogglePanel(item.id)}
              >
                <span className="sphere-index">{item.index}</span>
                <span className="sphere-label">{item.label}</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
