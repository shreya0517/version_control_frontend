import React from "react";

const Projects = () => {
  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Projects</h1>
          <p>Track milestones and team progress in one place.</p>
        </div>
        <div className="app-hero-side">
          <button className="app-button">Create project</button>
          <button className="app-button ghost">Templates</button>
        </div>
      </div>

      <div className="app-grid two">
        <div className="app-card">
          <header>
            <h3>Active boards</h3>
            <span className="app-badge">3</span>
          </header>
          <div className="app-list">
            <div className="app-list-item">
              <div>
                <h4>Q1 Product Launch</h4>
                <span>22 tasks, 6 in review</span>
              </div>
              <span className="app-badge">Due Mar 18</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>Infra Refresh</h4>
                <span>9 tasks, 2 blocked</span>
              </div>
              <span className="app-badge">Due Apr 2</span>
            </div>
          </div>
        </div>
        <div className="app-card">
          <header>
            <h3>Up next</h3>
            <span className="app-badge">Suggestions</span>
          </header>
          <div className="app-list">
            <div className="app-list-item">
              <div>
                <h4>Stakeholder review</h4>
                <span>Schedule demo for Q1 launch</span>
              </div>
              <span>Tomorrow</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>Capacity planning</h4>
                <span>Finalize sprint allocations</span>
              </div>
              <span>This week</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
