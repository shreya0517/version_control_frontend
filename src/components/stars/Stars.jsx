import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckIcon,
  ChevronDownIcon,
  PeopleIcon,
  SearchIcon,
  StarIcon,
  XIcon,
} from "@primer/octicons-react";
import { useAuth } from "../../authContext.jsx";

const listSortOptions = [
  "Name ascending (A-Z)",
  "Name descending (Z-A)",
  "Newest",
  "Oldest",
  "Last updated",
];

const repoSortOptions = ["Recently starred", "Recently active", "Most stars"];
const typeOptions = ["All", "Public", "Private"];

const Stars = () => {
  const { userProfile } = useAuth();
  const username = userProfile?.username || "user";
  const profilePicture = userProfile?.profilePicture || "";
  const userInitial = username.trim().charAt(0).toUpperCase() || "U";
  const followerCount = Array.isArray(userProfile?.followers) ? userProfile.followers.length : 0;
  const followingCount = Array.isArray(userProfile?.followedUsers) ? userProfile.followedUsers.length : 0;

  const [lists, setLists] = useState([]);
  const [listSort, setListSort] = useState("Last updated");
  const [repoSort, setRepoSort] = useState("Recently starred");
  const [selectedType, setSelectedType] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isListSortOpen, setIsListSortOpen] = useState(false);
  const [isRepoSortOpen, setIsRepoSortOpen] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);

  const repositories = useMemo(() => {
    const starRepos = Array.isArray(userProfile?.starRepos) ? userProfile.starRepos : [];
    return starRepos.map((repoId, index) => ({
      id: `${repoId}`,
      fullName: `starred-repository-${index + 1}`,
      description: "Starred repository",
      type: "Public",
      stars: 0,
      starredAt: "2026-01-01",
      updatedAt: "2026-01-01",
    }));
  }, [userProfile]);

  const listSortRef = useRef(null);
  const repoSortRef = useRef(null);
  const typeRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (listSortRef.current && !listSortRef.current.contains(event.target)) {
        setIsListSortOpen(false);
      }
      if (repoSortRef.current && !repoSortRef.current.contains(event.target)) {
        setIsRepoSortOpen(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target)) {
        setIsTypeOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const sortedLists = useMemo(() => {
    const data = [...lists];
    switch (listSort) {
      case "Name ascending (A-Z)":
        return data.sort((a, b) => a.name.localeCompare(b.name));
      case "Name descending (Z-A)":
        return data.sort((a, b) => b.name.localeCompare(a.name));
      case "Newest":
        return data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case "Oldest":
        return data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      default:
        return data.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }
  }, [listSort, lists]);

  const filteredRepos = useMemo(() => {
    let data = [...repositories];

    if (selectedType !== "All") {
      data = data.filter((repo) => repo.type === selectedType);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      data = data.filter(
        (repo) =>
          repo.fullName.toLowerCase().includes(query) ||
          repo.description.toLowerCase().includes(query)
      );
    }

    switch (repoSort) {
      case "Recently active":
        data.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
        break;
      case "Most stars":
        data.sort((a, b) => b.stars - a.stars);
        break;
      default:
        data.sort((a, b) => new Date(b.starredAt) - new Date(a.starredAt));
        break;
    }

    return data;
  }, [repositories, repoSort, searchQuery, selectedType]);

  const createList = () => {
    const index = lists.length + 1;
    const now = new Date().toISOString();
    setLists((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        name: `New list ${index}`,
        createdAt: now,
        updatedAt: now,
      },
    ]);
  };

  const searchStars = () => setSearchQuery(searchInput.trim());

  return (
    <section className="app-page stars-page">
      <div className="stars-layout">
        <aside className="stars-sidebar">
          <div className="stars-profile-avatar">
            {profilePicture ? (
              <img src={profilePicture} alt={username} className="stars-profile-image" />
            ) : (
              <span>{userInitial}</span>
            )}
          </div>
          <h2>{username}</h2>
          <p>@{username}</p>
          <Link to="/edit-profile" className="app-button ghost full">Edit profile</Link>
          <div className="stars-follow">
            <Link to="/followers">
              <PeopleIcon size={14} /> {followerCount} followers
            </Link>
            <span>.</span>
            <Link to="/following">{followingCount} following</Link>
          </div>
        </aside>

        <div className="stars-main">
          <section className="stars-panel">
            <header className="stars-panel-header">
              <h2>Lists ({lists.length})</h2>
              <div className="stars-actions">
                <div className="stars-dropdown" ref={listSortRef}>
                  <button
                    type="button"
                    className="stars-btn dark"
                    onClick={() => setIsListSortOpen((prev) => !prev)}
                  >
                    Sort <ChevronDownIcon size={12} />
                  </button>
                  {isListSortOpen ? (
                    <div className="stars-menu wide">
                      <div className="stars-menu-header">
                        <strong>Sort by</strong>
                        <button type="button" onClick={() => setIsListSortOpen(false)}>
                          <XIcon size={14} />
                        </button>
                      </div>
                      {listSortOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className="stars-menu-item"
                          onClick={() => {
                            setListSort(option);
                            setIsListSortOpen(false);
                          }}
                        >
                          <span className="stars-check">{listSort === option ? <CheckIcon size={14} /> : null}</span>
                          {option}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
                <button type="button" className="stars-btn success" onClick={createList}>Create list</button>
              </div>
            </header>

            {sortedLists.length === 0 ? (
              <div className="stars-empty">
                <StarIcon size={22} />
                <h3>Create your first list</h3>
                <p>
                  Lists make it easier to organize and curate repositories that you have starred.
                  <button type="button" onClick={createList}>Create your first list.</button>
                </p>
              </div>
            ) : (
              <div className="stars-list-grid">
                {sortedLists.map((list) => (
                  <article key={list.id} className="stars-list-card">
                    <h4>{list.name}</h4>
                    <span>Updated {new Date(list.updatedAt).toLocaleDateString()}</span>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="stars-panel">
            <header className="stars-panel-header">
              <h2>Stars</h2>
            </header>
            <div className="stars-toolbar">
              <div className="stars-search-row">
                <label className="stars-search-field">
                  <SearchIcon size={14} />
                  <input
                    type="text"
                    placeholder="Search stars"
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") searchStars();
                    }}
                  />
                </label>
                <button type="button" className="stars-btn dark" onClick={searchStars}>Search</button>
              </div>

              <div className="stars-filters">
                <div className="stars-dropdown" ref={typeRef}>
                  <button
                    type="button"
                    className="stars-btn dark"
                    onClick={() => setIsTypeOpen((prev) => !prev)}
                  >
                    Type: {selectedType} <ChevronDownIcon size={12} />
                  </button>
                  {isTypeOpen ? (
                    <div className="stars-menu">
                      {typeOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className="stars-menu-item"
                          onClick={() => {
                            setSelectedType(option);
                            setIsTypeOpen(false);
                          }}
                        >
                          <span className="stars-check">
                            {selectedType === option ? <CheckIcon size={14} /> : null}
                          </span>
                          {option}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="stars-dropdown" ref={repoSortRef}>
                  <button
                    type="button"
                    className="stars-btn dark"
                    onClick={() => setIsRepoSortOpen((prev) => !prev)}
                  >
                    Sort by: {repoSort} <ChevronDownIcon size={12} />
                  </button>
                  {isRepoSortOpen ? (
                    <div className="stars-menu">
                      {repoSortOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className="stars-menu-item"
                          onClick={() => {
                            setRepoSort(option);
                            setIsRepoSortOpen(false);
                          }}
                        >
                          <span className="stars-check">
                            {repoSort === option ? <CheckIcon size={14} /> : null}
                          </span>
                          {option}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            {filteredRepos.length === 0 ? (
              <div className="stars-empty stars-empty-small">
                <StarIcon size={22} />
                <h3>None</h3>
                <p>No starred repositories found for this account.</p>
              </div>
            ) : (
              <div className="stars-repo-list">
                {filteredRepos.map((repo) => (
                  <article key={repo.id} className="stars-repo-card">
                    <header>
                      <h4>{repo.fullName}</h4>
                      <span className="app-badge">{repo.type}</span>
                    </header>
                    <p>{repo.description}</p>
                    <div className="stars-repo-meta">
                      <span>{repo.stars.toLocaleString()} stars</span>
                      <span>Updated {new Date(repo.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </section>
  );
};

export default Stars;
