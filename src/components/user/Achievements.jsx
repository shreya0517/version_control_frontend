import React from "react";

const Achievements = () => {
  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Achievements</h1>
          <p>Milestones unlocked across your GitHub journey.</p>
        </div>
        <div className="app-hero-side">
          <span className="app-chip">Collected</span>
        </div>
      </div>

      <div className="app-grid two">
        <div className="app-card">
          <header>
            <h3>Recent badges</h3>
            <span className="app-badge">2026</span>
          </header>
          <div className="app-list">
            <div className="app-list-item">
              <div>
                <h4>Open source contributor</h4>
                <span>Merged 50 PRs</span>
              </div>
              <span className="app-badge">Gold</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>Collaboration champ</h4>
                <span>Reviewed 200 PRs</span>
              </div>
              <span className="app-badge">Silver</span>
            </div>
          </div>
        </div>
        <div className="app-card">
          <header>
            <h3>Next milestones</h3>
            <span className="app-badge">In progress</span>
          </header>
          <div className="app-list">
            <div className="app-list-item">
              <div>
                <h4>100-day streak</h4>
                <span>72/100 days</span>
              </div>
              <span>28 left</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>Community helper</h4>
                <span>Answer 25 discussions</span>
              </div>
              <span>18 left</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
