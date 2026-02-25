import React from "react";
import { useAuth } from "../../authContext.jsx";

const Followers = () => {
  const { userProfile } = useAuth();
  const followers = Array.isArray(userProfile?.followers) ? userProfile.followers : [];

  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Followers</h1>
          <p>People who follow your work.</p>
        </div>
      </div>

      <div className="app-card">
        <header>
          <h3>Follower list</h3>
          <span className="app-badge">{followers.length}</span>
        </header>
        {followers.length === 0 ? (
          <div className="app-list-item">
            <div>
              <h4>None</h4>
              <span>No followers yet.</span>
            </div>
          </div>
        ) : (
          <div className="app-list">
            {followers.map((entry, index) => (
              <div className="app-list-item" key={`${entry}-${index}`}>
                <div>
                  <h4>{entry}</h4>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Followers;
