import React from "react";
const Dashboard = () => {
  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Dashboard</h1>
          <p>Track your recent work and jump back in.</p>
        </div>
        <div className="app-hero-side">
          <span className="app-chip">Active sprint</span>
          <button className="app-button">Create repository</button>
          <button className="app-button ghost">New project</button>
        </div>
      </div>

      <div className="app-grid three">
        <div className="app-card">
          <header>
            <h3>Pull requests</h3>
            <span className="app-badge">Last 7 days</span>
          </header>
          <div className="app-kpi">
            <strong>12</strong>
            <span className="app-muted">Open across 4 repos</span>
          </div>
        </div>
        <div className="app-card">
          <header>
            <h3>Issues</h3>
            <span className="app-badge">Assigned</span>
          </header>
          <div className="app-kpi">
            <strong>5</strong>
            <span className="app-muted">2 need triage today</span>
          </div>
        </div>
        <div className="app-card">
          <header>
            <h3>CI status</h3>
            <span className="app-badge">Main branch</span>
          </header>
          <div className="app-kpi">
            <strong>Green</strong>
            <span className="app-muted">Builds passing 18 hours</span>
          </div>
        </div>
      </div>

      <div className="app-grid two">
        <div className="app-card">
          <header>
            <h3>Recent activity</h3>
            <span className="app-badge">Today</span>
          </header>
          <div className="app-list">
            <div className="app-list-item">
              <div>
                <h4>api-gateway</h4>
                <span>Opened PR: add rate limiting</span>
              </div>
              <span>2h ago</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>design-system</h4>
                <span>Commented on issue #214</span>
              </div>
              <span>4h ago</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>infra</h4>
                <span>Updated deployment secrets</span>
              </div>
              <span>Yesterday</span>
            </div>
          </div>
        </div>
        <div className="app-card">
          <header>
            <h3>Next up</h3>
            <span className="app-badge">Plan</span>
          </header>
          <div className="app-list">
            <div className="app-list-item">
              <div>
                <h4>Ship onboarding docs</h4>
                <span>Review checklist with team</span>
              </div>
              <span>Today</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>Refactor auth flow</h4>
                <span>Scope work for Q2</span>
              </div>
              <span>This week</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
