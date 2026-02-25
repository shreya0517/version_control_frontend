import React from "react";
import { useAuth } from "../../authContext.jsx";

const Following = () => {
  const { userProfile } = useAuth();
  const following = Array.isArray(userProfile?.followedUsers) ? userProfile.followedUsers : [];

  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Following</h1>
          <p>Accounts and teams you follow.</p>
        </div>
      </div>

      <div className="app-card">
        <header>
          <h3>Following list</h3>
          <span className="app-badge">{following.length}</span>
        </header>
        {following.length === 0 ? (
          <div className="app-list-item">
            <div>
              <h4>None</h4>
              <span>You are not following anyone yet.</span>
            </div>
          </div>
        ) : (
          <div className="app-list">
            {following.map((entry, index) => (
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

export default Following;
