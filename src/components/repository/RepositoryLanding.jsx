import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import {
  CodeIcon,
  EyeIcon,
  GearIcon,
  GitPullRequestIcon,
  IssueOpenedIcon,
  PinIcon,
  PeopleIcon,
  RepoIcon,
  StarIcon,
} from "@primer/octicons-react";
import { useAuth } from "../../authContext.jsx";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const RepositoryLanding = () => {
  const { repoId } = useParams();
  const { userProfile } = useAuth();
  const fallbackUsername = userProfile?.username || "user";
  const [repository, setRepository] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedItem, setCopiedItem] = useState("");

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
        if (!repo) {
          setError("Repository not found.");
          setRepository(null);
          return;
        }

        setRepository(repo);
      } catch {
        setError("Unable to load repository.");
        setRepository(null);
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
  const repoUrl = `https://github.com/${ownerName}/${repoName}.git`;

  const createCommands = [
    `echo "# ${repoName}" >> README.md`,
    "git init",
    "git add README.md",
    'git commit -m "first commit"',
    "git branch -M main",
    `git remote add origin ${repoUrl}`,
    "git push -u origin main",
  ];

  const pushCommands = [
    `git remote add origin ${repoUrl}`,
    "git branch -M main",
    "git push -u origin main",
  ];

  const copyText = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedItem(key);
      window.setTimeout(() => setCopiedItem(""), 1400);
    } catch {
      setCopiedItem("");
    }
  };

  return (
    <section className="repo-landing-page">
      {isLoading ? <p className="app-muted">Loading repository...</p> : null}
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

            <div className="repo-landing-actions">
              <button type="button"><PinIcon size={14} /> Pin</button>
              <button type="button"><EyeIcon size={14} /> Watch 0</button>
              <button type="button"><GitPullRequestIcon size={14} /> Fork 0</button>
              <button type="button"><StarIcon size={14} /> Star 0</button>
            </div>
          </header>

          <nav className="repo-landing-tabs" aria-label="Repository sections">
            <NavLink to={`/repositories/${repoId}`} end><CodeIcon size={14} /> Code</NavLink>
            <button type="button"><IssueOpenedIcon size={14} /> Issues</button>
            <button type="button"><GitPullRequestIcon size={14} /> Pull requests</button>
            <button type="button"><PeopleIcon size={14} /> Projects</button>
            <NavLink to={`/repositories/${repoId}/settings`}><GearIcon size={14} /> Settings</NavLink>
          </nav>

          <div className="repo-landing-top-cards">
            <article>
              <h2>Start coding with Codespaces</h2>
              <p>Add a README file and start coding in a secure, configurable, and dedicated environment.</p>
              <button type="button">Create a codespace</button>
            </article>
            <article>
              <h2>Add collaborators to this repository</h2>
              <p>Search for people using their GitHub username or email address.</p>
              <button type="button">Invite collaborators</button>
            </article>
          </div>

          <section className="repo-quick-setup">
            <header>
              <h3>Quick setup if you&apos;ve done this kind of thing before</h3>
            </header>

            <div className="repo-quick-clone">
              <div className="repo-quick-clone-protocols">
                <button type="button" className="active">HTTPS</button>
                <button type="button">SSH</button>
              </div>
              <div className="repo-quick-clone-url">{repoUrl}</div>
              <button
                type="button"
                className="repo-copy-btn"
                onClick={() => copyText(repoUrl, "clone")}
              >
                {copiedItem === "clone" ? "Copied" : "Copy"}
              </button>
            </div>

            <p className="repo-quick-links">
              Get started by <button type="button">creating a new file</button> or <button type="button">uploading an existing file</button>.
              We recommend every repository include a <button type="button">README</button>, <button type="button">LICENSE</button>, and <button type="button">.gitignore</button>.
            </p>

            <div className="repo-quick-command-block">
              <h4>...or create a new repository on the command line</h4>
              <pre>{createCommands.join("\n")}</pre>
              <button
                type="button"
                className="repo-copy-btn"
                onClick={() => copyText(createCommands.join("\n"), "create")}
              >
                {copiedItem === "create" ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="repo-quick-command-block">
              <h4>...or push an existing repository from the command line</h4>
              <pre>{pushCommands.join("\n")}</pre>
              <button
                type="button"
                className="repo-copy-btn"
                onClick={() => copyText(pushCommands.join("\n"), "push")}
              >
                {copiedItem === "push" ? "Copied" : "Copy"}
              </button>
            </div>
          </section>
        </>
      ) : null}
    </section>
  );
};

export default RepositoryLanding;
