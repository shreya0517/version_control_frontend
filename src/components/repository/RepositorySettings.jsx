import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import {
  CodeIcon,
  GearIcon,
  GitPullRequestIcon,
  IssueOpenedIcon,
  PeopleIcon,
  RepoIcon,
} from "@primer/octicons-react";
import { useAuth } from "../../authContext.jsx";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const RepositorySettings = () => {
  const { repoId } = useParams();
  const { userProfile } = useAuth();
  const fallbackUsername = userProfile?.username || "user";
  const [repository, setRepository] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [repoNameInput, setRepoNameInput] = useState("");

  useEffect(() => {
    if (!repoId) {
      return;
    }

    const fetchRepository = async () => {
      setIsLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE_URL}/repo/${repoId}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data?.message || "Repository not found.");
          setRepository(null);
          return;
        }

        const repo = Array.isArray(data) ? data[0] : data;
        setRepository(repo || null);
        setRepoNameInput(repo?.name || "");
      } catch {
        setError("Unable to load repository settings.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchRepository();
  }, [repoId]);

  const ownerName = useMemo(() => {
    if (repository?.owner && typeof repository.owner === "object" && repository.owner.username) {
      return repository.owner.username;
    }
    return fallbackUsername;
  }, [fallbackUsername, repository?.owner]);

  const repoName = repository?.name || "repository";
  const isPublic = repository?.visibility !== false;

  return (
    <section className="repo-settings-page">
      {isLoading ? <p className="app-muted">Loading settings...</p> : null}
      {error ? <p className="app-muted">{error}</p> : null}

      {!isLoading && !error && repository ? (
        <>
          <header className="repo-landing-header">
            <div className="repo-landing-title-row">
              <RepoIcon size={18} />
              <h1>
                <Link to="/overview">{ownerName}</Link>
                <span>/</span>
                <strong>{repoName}</strong>
              </h1>
              <span className="repo-landing-visibility">{isPublic ? "Public" : "Private"}</span>
            </div>
          </header>

          <nav className="repo-landing-tabs" aria-label="Repository sections">
            <NavLink to={`/repositories/${repoId}`} end><CodeIcon size={14} /> Code</NavLink>
            <button type="button"><IssueOpenedIcon size={14} /> Issues</button>
            <button type="button"><GitPullRequestIcon size={14} /> Pull requests</button>
            <button type="button"><PeopleIcon size={14} /> Projects</button>
            <NavLink to={`/repositories/${repoId}/settings`}><GearIcon size={14} /> Settings</NavLink>
          </nav>

          <div className="repo-settings-layout">
            <aside className="repo-settings-sidebar">
              <div className="repo-settings-group">
                <h3>General</h3>
                <button type="button" className="active">General</button>
              </div>
              <div className="repo-settings-group">
                <h3>Access</h3>
                <button type="button">Collaborators</button>
                <button type="button">Moderation options</button>
              </div>
              <div className="repo-settings-group">
                <h3>Code and automation</h3>
                <button type="button">Rules</button>
                <button type="button">Actions</button>
                <button type="button">Webhooks</button>
                <button type="button">Environments</button>
                <button type="button">Pages</button>
              </div>
              <div className="repo-settings-group">
                <h3>Security</h3>
                <button type="button">Advanced Security</button>
                <button type="button">Deploy keys</button>
                <button type="button">Secrets and variables</button>
              </div>
              <div className="repo-settings-group">
                <h3>Integrations</h3>
                <button type="button">GitHub Apps</button>
                <button type="button">Email notifications</button>
              </div>
            </aside>

            <main className="repo-settings-main">
              <section className="repo-settings-section">
                <h2>General</h2>
                <label className="repo-settings-inline-input">
                  Repository name
                  <div>
                    <input value={repoNameInput} onChange={(event) => setRepoNameInput(event.target.value)} />
                    <button type="button">Rename</button>
                  </div>
                </label>
                <label className="repo-settings-check-row">
                  <input type="checkbox" />
                  <div>
                    <strong>Template repository</strong>
                    <p>Template repositories let users generate new repositories with the same directory structure and files.</p>
                  </div>
                </label>
                <label className="repo-settings-check-row">
                  <input type="checkbox" />
                  <div>
                    <strong>Require contributors to sign off on web-based commits</strong>
                    <p>Enabling this setting will require contributors to sign off on commits made through the web interface.</p>
                  </div>
                </label>
              </section>

              <section className="repo-settings-section">
                <h2>Features</h2>
                <label className="repo-settings-check-row">
                  <input type="checkbox" defaultChecked />
                  <div>
                    <strong>Wikis</strong>
                    <p>Wikis host documentation for your repository.</p>
                  </div>
                </label>
                <label className="repo-settings-check-row">
                  <input type="checkbox" defaultChecked />
                  <div>
                    <strong>Issues</strong>
                    <p>Issues integrate lightweight task tracking into your repository.</p>
                  </div>
                </label>
                <div className="repo-settings-promo">
                  <div>
                    <h4>Get organized with issue templates</h4>
                    <p>Give contributors issue templates that help your project move forward.</p>
                  </div>
                  <button type="button">Set up templates</button>
                </div>
                <label className="repo-settings-check-row">
                  <input type="checkbox" />
                  <div>
                    <strong>Sponsorships</strong>
                    <p>Sponsorships help your community know how to financially support this repository.</p>
                  </div>
                </label>
                <label className="repo-settings-check-row">
                  <input type="checkbox" />
                  <div>
                    <strong>Discussions</strong>
                    <p>Discussions is the space for your community to ask questions and share ideas.</p>
                  </div>
                </label>
              </section>

              <section className="repo-settings-section">
                <h2>Pull Requests</h2>
                <label className="repo-settings-check-row">
                  <input type="checkbox" defaultChecked />
                  <div>
                    <strong>Allow merge commits</strong>
                    <p>Add all commits from the head branch to the base branch with a merge commit.</p>
                  </div>
                </label>
                <label className="repo-settings-check-row">
                  <input type="checkbox" defaultChecked />
                  <div>
                    <strong>Allow squash merging</strong>
                    <p>Combine all commits from the head branch into a single commit in the base branch.</p>
                  </div>
                </label>
                <label className="repo-settings-check-row">
                  <input type="checkbox" defaultChecked />
                  <div>
                    <strong>Allow rebase merging</strong>
                    <p>Add all commits from the head branch onto the base branch individually.</p>
                  </div>
                </label>
                <label className="repo-settings-check-row">
                  <input type="checkbox" />
                  <div>
                    <strong>Allow auto-merge</strong>
                    <p>Waits for merge requirements to be met and then merges automatically.</p>
                  </div>
                </label>
                <label className="repo-settings-check-row">
                  <input type="checkbox" />
                  <div>
                    <strong>Automatically delete head branches</strong>
                    <p>Deleted branches will still be able to be restored.</p>
                  </div>
                </label>
              </section>

              <section className="repo-settings-section">
                <h2>Danger Zone</h2>
                <div className="repo-danger-zone">
                  <div className="repo-danger-row">
                    <div>
                      <strong>Change repository visibility</strong>
                      <p>This repository is currently {isPublic ? "public" : "private"}.</p>
                    </div>
                    <button type="button">Change visibility</button>
                  </div>
                  <div className="repo-danger-row">
                    <div>
                      <strong>Disable branch protection rules</strong>
                      <p>Disable branch protection rules enforcement and APIs.</p>
                    </div>
                    <button type="button">Disable branch protection rules</button>
                  </div>
                  <div className="repo-danger-row">
                    <div>
                      <strong>Transfer ownership</strong>
                      <p>Transfer this repository to another user or organization.</p>
                    </div>
                    <button type="button">Transfer</button>
                  </div>
                  <div className="repo-danger-row">
                    <div>
                      <strong>Archive this repository</strong>
                      <p>Mark this repository as archived and read-only.</p>
                    </div>
                    <button type="button">Archive this repository</button>
                  </div>
                  <div className="repo-danger-row">
                    <div>
                      <strong>Delete this repository</strong>
                      <p>Once you delete a repository, there is no going back. Please be certain.</p>
                    </div>
                    <button type="button">Delete this repository</button>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </>
      ) : null}
    </section>
  );
};

export default RepositorySettings;
