import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../authContext.jsx";

const Repositories = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [repositories, setRepositories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  useEffect(() => {
    const fetchRepositories = async () => {
      if (!currentUser) {
        setRepositories([]);
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE_URL}/repo/user/${currentUser}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        const data = await response.json();
        if (!response.ok) {
          setError(data?.message || "Failed to fetch repositories.");
          setRepositories([]);
          return;
        }

        setRepositories(Array.isArray(data?.repositories) ? data.repositories : []);
      } catch {
        setError("Failed to fetch repositories.");
        setRepositories([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRepositories();
  }, [API_BASE_URL, currentUser]);

  return (
    <section className="app-page">
      <div className="app-hero">
        <div>
          <h1 className="app-section-title">Repositories</h1>
          <p>Manage your public and private projects.</p>
        </div>
        <div className="app-hero-side">
          <button className="app-button" onClick={() => navigate("/create")}>New repository</button>
        </div>
      </div>

      <div className="app-card">
        <header>
          <h3>Your repositories</h3>
          <span className="app-badge">{repositories.length} total</span>
        </header>

        {isLoading ? <p className="app-muted">Loading repositories...</p> : null}
        {error ? <p className="app-muted">{error}</p> : null}

        {!isLoading && !error ? (
          repositories.length > 0 ? (
            <div className="app-list">
              {repositories.map((repo) => (
                <div className="app-list-item" key={repo._id}>
                  <div>
                    <h4>
                      <button
                        type="button"
                        className="repo-list-link-button"
                        onClick={() => navigate(`/repositories/${repo._id}`)}
                      >
                        {repo.name}
                      </button>
                    </h4>
                    <span>{repo.description || "No description"}</span>
                  </div>
                  <span className="app-badge">{repo.visibility ? "Public" : "Private"}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="app-list-item">
              <div>
                <h4>None</h4>
                <span>No repositories available for this account.</span>
              </div>
            </div>
          )
        ) : null}
      </div>
    </section>
  );
};

export default Repositories;
