import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDownIcon, RepoIcon } from "@primer/octicons-react";
import { useAuth } from "../../authContext.jsx";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const CreateRepository = () => {
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  const username = userProfile?.username || "user";
  const [selectedOwner, setSelectedOwner] = useState(currentUser || "");
  const [isOwnerMenuOpen, setIsOwnerMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState("Public");
  const [addReadme, setAddReadme] = useState(false);
  const [gitignore, setGitignore] = useState("No .gitignore");
  const [license, setLicense] = useState("No license");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [nameStatus, setNameStatus] = useState("idle");
  const ownerMenuRef = useRef(null);

  const isNameValid = useMemo(() => /^[a-zA-Z0-9._-]{2,100}$/.test(name.trim()), [name]);
  const suggestion = useMemo(() => {
    const adjectives = ["brisk", "lunar", "silent", "vivid", "atomic", "delta", "oceanic"];
    const nouns = ["falcon", "harbor", "circuit", "forge", "beacon", "vertex", "payload"];
    const seed = (username.length + new Date().getDate()) % adjectives.length;
    return `${adjectives[seed]}-${nouns[(seed + 2) % nouns.length]}`;
  }, [username]);

  useEffect(() => {
    setSelectedOwner(currentUser || "");
  }, [currentUser]);

  useEffect(() => {
    const closeOnOutside = (event) => {
      if (!ownerMenuRef.current || ownerMenuRef.current.contains(event.target)) {
        return;
      }
      setIsOwnerMenuOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutside);
    return () => document.removeEventListener("mousedown", closeOnOutside);
  }, []);

  useEffect(() => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameStatus("idle");
      return;
    }

    if (!isNameValid) {
      setNameStatus("invalid");
      return;
    }

    setNameStatus("checking");
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/repo/name/${encodeURIComponent(trimmedName)}`);
        const data = await response.json();
        const exists = Array.isArray(data) ? data.length > 0 : false;
        setNameStatus(exists ? "taken" : "available");
      } catch {
        setNameStatus("available");
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [name, isNameValid]);

  const canCreate =
    !!name.trim() &&
    isNameValid &&
    nameStatus !== "taken" &&
    nameStatus !== "checking" &&
    !isSaving;

  const createRepository = async () => {
    if (!currentUser) {
      setMessage("User not found. Please log in again.");
      return;
    }

    if (!isNameValid || nameStatus === "taken" || nameStatus === "checking") {
      setMessage("Repository name must be 2+ characters and use only letters, numbers, ., _, -");
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      const payload = {
        owner: selectedOwner || currentUser,
        name: name.trim(),
        description: description.trim(),
        visibility: visibility === "Public",
        content: addReadme ? ["# README"] : [],
        issues: [],
      };

      const response = await fetch(`${API_BASE_URL}/repo/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok) {
        setMessage(result?.error || result?.message || "Unable to create repository.");
        return;
      }

      const newRepoId = result?.repositoryID;
      if (newRepoId) {
        navigate(`/repositories/${newRepoId}`);
      } else {
        navigate("/repositories");
      }
    } catch {
      setMessage("Unable to create repository right now.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="create-repo-page">
      <header className="create-repo-header">
        <h1>Create a new repository</h1>
        <p>
          Repositories contain a project&apos;s files and version history. Required fields are marked with an asterisk (*).
        </p>
      </header>

      <div className="create-repo-flow">
        <div className="create-repo-step">
          <span>1</span>
          <h2>General</h2>
        </div>

        <div className="create-repo-panel">
          <div className="create-repo-row">
            <label>
              Owner *
              <div className="create-repo-owner-wrap" ref={ownerMenuRef}>
                <button
                  type="button"
                  className="create-repo-owner"
                  onClick={() => setIsOwnerMenuOpen((prev) => !prev)}
                >
                  <span className="create-repo-owner-avatar">{username.charAt(0).toUpperCase() || "U"}</span>
                  <strong>{username}</strong>
                  <ChevronDownIcon size={12} />
                </button>
                {isOwnerMenuOpen ? (
                  <div className="create-repo-owner-menu">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOwner(currentUser || "");
                        setIsOwnerMenuOpen(false);
                      }}
                    >
                      {username}
                    </button>
                  </div>
                ) : null}
              </div>
            </label>

            <label>
              Repository name *
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="my-repository"
                required
              />
              {name.trim() ? (
                <span className={`create-repo-hint ${nameStatus === "available" ? "ok" : "bad"}`}>
                  {nameStatus === "checking" ? "Checking availability..." : null}
                  {nameStatus === "available" ? `${name.trim()} is available.` : null}
                  {nameStatus === "taken" ? `${name.trim()} already exists.` : null}
                  {nameStatus === "invalid" ? "Repository name is not valid." : null}
                </span>
              ) : null}
            </label>
          </div>

          <p className="create-repo-suggest">
            Great repository names are short and memorable. How about{" "}
            <button
              type="button"
              className="create-repo-suggest-link"
              onClick={() => setName(suggestion)}
            >
              {suggestion}
            </button>
            ?
          </p>

          <label>
            Description
            <input
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={350}
            />
            <span className="create-repo-counter">{description.length} / 350 characters</span>
          </label>
        </div>

        <div className="create-repo-step">
          <span>2</span>
          <h2>Configuration</h2>
        </div>

        <div className="create-repo-panel">
          <div className="create-repo-option">
            <div>
              <h3>Choose visibility *</h3>
              <p>Choose who can see and commit to this repository</p>
            </div>
            <select value={visibility} onChange={(event) => setVisibility(event.target.value)}>
              <option>Public</option>
              <option>Private</option>
            </select>
          </div>

          <div className="create-repo-option">
            <div>
              <h3>Add README</h3>
              <p>README files can be used as longer descriptions.</p>
            </div>
            <label className="create-repo-switch">
              <input
                type="checkbox"
                checked={addReadme}
                onChange={(event) => setAddReadme(event.target.checked)}
              />
              <span>{addReadme ? "On" : "Off"}</span>
            </label>
          </div>

          <div className="create-repo-option">
            <div>
              <h3>Add .gitignore</h3>
              <p>.gitignore tells git which files not to track.</p>
            </div>
            <select value={gitignore} onChange={(event) => setGitignore(event.target.value)}>
              <option>No .gitignore</option>
              <option>Node</option>
              <option>Python</option>
              <option>Java</option>
            </select>
          </div>

          <div className="create-repo-option">
            <div>
              <h3>Add license</h3>
              <p>Licenses explain how others can use your code.</p>
            </div>
            <select value={license} onChange={(event) => setLicense(event.target.value)}>
              <option>No license</option>
              <option>MIT</option>
              <option>Apache 2.0</option>
              <option>GPL v3</option>
            </select>
          </div>
        </div>
      </div>

      {message ? <p className="create-repo-message">{message}</p> : null}

      <div className="create-repo-actions">
        <button type="button" className="create-repo-submit" onClick={createRepository} disabled={!canCreate}>
          <RepoIcon size={16} /> {isSaving ? "Creating..." : "Create repository"}
        </button>
      </div>
    </section>
  );
};

export default CreateRepository;
