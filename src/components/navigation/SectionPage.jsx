import React from "react";

const SectionPage = ({ title, description, primaryAction, secondaryAction, items = [] }) => {
  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">{title}</h1>
          <p>{description}</p>
        </div>
        <div className="app-hero-side">
          {primaryAction ? <button className="app-button">{primaryAction}</button> : null}
          {secondaryAction ? <button className="app-button ghost">{secondaryAction}</button> : null}
        </div>
      </div>

      <div className="app-card">
        <header>
          <h3>{title} workspace</h3>
          <span className="app-badge">Preview</span>
        </header>
        <div className="app-list">
          {items.map((item) => (
            <div className="app-list-item" key={item.title}>
              <div>
                <h4>{item.title}</h4>
                <span>{item.subtitle}</span>
              </div>
              <span className="app-badge">{item.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionPage;
