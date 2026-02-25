import React from "react";
import { useAuth } from "../../authContext.jsx";
const Profile = () => {
  const { userProfile } = useAuth();
  const username = userProfile?.username || "user";
  const email = userProfile?.email || "No email added";

  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Profile</h1>
          <p>Public bio, contact info, and contribution stats.</p>
        </div>
        <div className="app-hero-side">
          <button className="app-button">Edit profile</button>
          <button className="app-button ghost">Share profile</button>
        </div>
      </div>

      <div className="app-grid two">
        <div className="app-card">
          <header>
            <h3>About</h3>
            <span className="app-badge">Public</span>
          </header>
          <p>Public profile information for @{username}.</p>
          <div className="app-list">
            <div className="app-list-item">
              <div>
                <h4>Location</h4>
                <span>Not set</span>
              </div>
              <span className="app-badge">Profile</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>Email</h4>
                <span>{email}</span>
              </div>
              <span>Account</span>
            </div>
          </div>
        </div>
        <div className="app-card">
          <header>
            <h3>Contribution streak</h3>
            <span className="app-badge">28 days</span>
          </header>
          <div className="app-list">
            <div className="app-list-item">
              <div>
                <h4>PRs merged</h4>
                <span>42 this quarter</span>
              </div>
              <span>+12%</span>
            </div>
            <div className="app-list-item">
              <div>
                <h4>Issues closed</h4>
                <span>19 this quarter</span>
              </div>
              <span>+7%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
