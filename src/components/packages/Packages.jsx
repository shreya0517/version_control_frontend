import React from "react";

const Packages = () => {
  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Packages</h1>
          <p>Manage published artifacts and registries.</p>
        </div>
      </div>

      <div className="app-card">
        <header>
          <h3>Recent packages</h3>
          <span className="app-badge">Private</span>
        </header>
        <div className="app-list">
          <div className="app-list-item">
            <div>
              <h4>@account/design-tokens</h4>
              <span>v2.4.1 - Published recently</span>
            </div>
            <span className="app-badge">npm</span>
          </div>
          <div className="app-list-item">
            <div>
              <h4>@account/utils</h4>
              <span>v1.9.0 - Published recently</span>
            </div>
            <span className="app-badge">npm</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Packages;
