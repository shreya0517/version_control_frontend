import React from "react";
const StarredRepositories = () => {
  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Starred Repositories</h1>
          <p>Keep track of projects you rely on.</p>
        </div>
        <div className="app-hero-side">
          <button className="app-button">Create list</button>
          <button className="app-button ghost">Export</button>
        </div>
      </div>

      <div className="app-card">
        <header>
          <h3>Favorites</h3>
          <span className="app-badge">Pinned</span>
        </header>
        <div className="app-list">
          <div className="app-list-item">
            <div>
              <h4>chakra-ui/chakra-ui</h4>
              <span>Component system for React</span>
            </div>
            <span className="app-badge">UI</span>
          </div>
          <div className="app-list-item">
            <div>
              <h4>grafana/loki</h4>
              <span>Log aggregation system</span>
            </div>
            <span className="app-badge">Ops</span>
          </div>
          <div className="app-list-item">
            <div>
              <h4>hashicorp/terraform</h4>
              <span>Infrastructure as code</span>
            </div>
            <span className="app-badge">Infra</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StarredRepositories;
