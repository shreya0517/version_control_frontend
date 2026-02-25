import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../authContext.jsx";

const Signout = () => {
  const navigate = useNavigate();
  const { userProfile, setCurrentUser } = useAuth();
  const username = userProfile?.username || "user";
  const profilePicture = userProfile?.profilePicture || "";
  const userInitial = username.trim().charAt(0).toUpperCase() || "U";

  const signOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setCurrentUser(null);
    navigate("/auth");
  };

  return (
    <section className="signout-page">
      <div className="signout-panel">
        <h1>Select account to sign out</h1>

        <div className="signout-account-card">
          <div className="signout-account-meta">
            <div className="signout-account-avatar">
              {profilePicture ? (
                <img src={profilePicture} alt={username} className="signout-avatar-image" />
              ) : (
                userInitial
              )}
            </div>
            <div>
              <p>Signed in as</p>
              <strong>{username}</strong>
            </div>
          </div>

          <button type="button" className="signout-button" onClick={signOut}>
            Sign out
          </button>
        </div>

        <button type="button" className="signout-all-button" onClick={signOut}>
          Sign out from all accounts
        </button>
      </div>
    </section>
  );
};

export default Signout;
