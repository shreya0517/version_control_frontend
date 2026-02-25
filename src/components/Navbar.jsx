import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  BookIcon,
  ChevronDownIcon,
  CopilotIcon,
  GitPullRequestIcon,
  HomeIcon,
  InboxIcon,
  IssueOpenedIcon,
  McpIcon,
  PackageIcon,
  PeopleIcon,
  PlusIcon,
  ProjectIcon,
  RepoIcon,
  SearchIcon,
  SidebarExpandIcon,
  StarIcon,
  ThreeBarsIcon,
  XIcon,
} from "@primer/octicons-react";
import { useAuth } from "../authContext.jsx";
import githubMarkWhite from "../assets/github-mark-white.svg";
import "./navbar.css";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { userProfile, currentUser } = useAuth();
  const location = useLocation();
  const userMenuRef = useRef(null);
  const username = userProfile?.username || "user";
  const profilePicture = userProfile?.profilePicture || "";
  const userInitial = username.trim().charAt(0).toUpperCase() || "U";
  const [topRepositories, setTopRepositories] = useState([]);
  const [repositoryCount, setRepositoryCount] = useState(0);
  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const hiddenPaths = ["/auth", "/signup", "/signout"];
  const userMenuSections = [
    [
      { label: "Profile", to: "/profile" },
      { label: "Repositories", to: "/repositories" },
      { label: "Stars", to: "/stars" },
      { label: "Gists", to: "/gists" },
      { label: "Organizations", to: "/organizations" },
      { label: "Enterprises", to: "/enterprises" },
      { label: "Sponsors", to: "/sponsors" },
    ],
    [
      { label: "Settings", to: "/settings" },
      { label: "Copilot settings", to: "/copilot-settings" },
      { label: "Feature preview", to: "/feature-preview", badge: "New" },
      { label: "Appearance", to: "/appearance" },
      { label: "Accessibility", to: "/accessibility" },
      { label: "Try Enterprise", to: "/try-enterprise", badge: "Free" },
    ],
  ];

  useEffect(() => {
    const closeOnOutside = (event) => {
      if (!userMenuRef.current || userMenuRef.current.contains(event.target)) {
        return;
      }
      setIsUserMenuOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutside);
    return () => document.removeEventListener("mousedown", closeOnOutside);
  }, []);

  useEffect(() => {
    const fetchTopRepositories = async () => {
      if (!currentUser) {
        setTopRepositories([]);
        setRepositoryCount(0);
        return;
      }

      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE_URL}/repo/user/${currentUser}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        if (!response.ok) {
          setTopRepositories([]);
          setRepositoryCount(0);
          return;
        }

        const data = await response.json();
        const repositories = Array.isArray(data?.repositories) ? data.repositories : [];
        setRepositoryCount(repositories.length);
        setTopRepositories(repositories.slice(0, 5));
      } catch {
        setTopRepositories([]);
        setRepositoryCount(0);
      }
    };

    fetchTopRepositories();
  }, [API_BASE_URL, currentUser]);

  useEffect(() => {
    if (["/auth", "/signup", "/signout"].includes(location.pathname)) {
      document.title = "GitHub";
      return;
    }

    document.title = username;
  }, [location.pathname, username]);

  if (hiddenPaths.includes(location.pathname)) {
    return null;
  }

  return (
    <header className="gh-navbar" role="banner">
      <div className="gh-top-row">
        <div className="gh-top-left">
          <button
            type="button"
            className="gh-icon-pill gh-tooltip"
            data-tooltip="Open menu"
            aria-label="Open navigation menu"
            onClick={() => setIsSidebarOpen(true)}
          >
            <ThreeBarsIcon size={16} />
          </button>
          <Link to="/overview" className="gh-logo-link" aria-label="Go to overview">
            <img src={githubMarkWhite} alt="GitHub" className="gh-logo" />
          </Link>
          <Link to="/overview" className="gh-username gh-username-link" aria-label="Go to overview">
            {username}
          </Link>
        </div>

        <div className="gh-top-right" aria-label="User actions">
          <label className="gh-search-wrap" aria-label="Search">
            <span className="gh-search-icon" aria-hidden="true">
              <SearchIcon size={14} />
            </span>
            <input
              type="text"
              className="gh-search"
              placeholder="Type / to search"
              readOnly
            />
          </label>

          <div className="gh-icon-group" aria-label="Toolbar">
            <button type="button" className="gh-icon-pill gh-tooltip" data-tooltip="Teams" aria-label="Teams">
              <PeopleIcon size={16} />
              <ChevronDownIcon size={12} />
            </button>
            <Link to="/create" className="gh-icon-pill gh-tooltip" data-tooltip="Create new" aria-label="Create repository">
              <PlusIcon size={16} />
              <ChevronDownIcon size={12} />
            </Link>
            <NavLink to="/issues" className="gh-icon-pill gh-tooltip" data-tooltip="Issues" aria-label="Issues">
              <IssueOpenedIcon size={16} />
            </NavLink>
            <NavLink to="/pull-requests" className="gh-icon-pill gh-tooltip" data-tooltip="Pull requests" aria-label="Pull requests">
              <GitPullRequestIcon size={16} />
            </NavLink>
            <NavLink to="/repositories" className="gh-icon-pill gh-tooltip" data-tooltip="Repositories" aria-label="Repositories">
              <RepoIcon size={16} />
            </NavLink>
            <NavLink
              to="/notifications"
              className="gh-icon-pill gh-icon-pill-alert gh-tooltip"
              data-tooltip="You have unread notifications"
              aria-label="Inbox notifications"
            >
              <InboxIcon size={16} />
              <span className="gh-alert-dot" aria-hidden="true" />
            </NavLink>
          </div>

          <div className="gh-user-menu-wrap" ref={userMenuRef}>
            <button
              type="button"
              className="gh-avatar gh-tooltip"
              data-tooltip="Profile"
              aria-label="Open profile menu"
              onClick={() => setIsUserMenuOpen((prev) => !prev)}
            >
              {profilePicture ? (
                <img src={profilePicture} alt={username} className="gh-avatar-image" />
              ) : (
                userInitial
              )}
            </button>

            {isUserMenuOpen ? (
              <div className="gh-user-menu">
                <div className="gh-user-menu-header">
                  <div className="gh-user-menu-avatar">
                    {profilePicture ? (
                      <img src={profilePicture} alt={username} className="gh-avatar-image" />
                    ) : (
                      userInitial
                    )}
                  </div>
                  <div>
                    <strong>{username}</strong>
                    <p>{username}</p>
                  </div>
                </div>

                <button type="button" className="gh-user-menu-action">
                  Set status
                </button>

                {userMenuSections.map((section, index) => (
                  <div className="gh-user-menu-section" key={`section-${index}`}>
                    {section.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="gh-user-menu-link"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <span>{item.label}</span>
                        {item.badge ? <span className="gh-user-menu-item-badge">{item.badge}</span> : null}
                      </Link>
                    ))}
                  </div>
                ))}

                <div className="gh-user-menu-section">
                  <Link to="/signout" className="gh-user-menu-link gh-user-menu-signout" onClick={() => setIsUserMenuOpen(false)}>
                    Sign out
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <nav className="gh-bottom-row" aria-label="Profile navigation">
        <NavLink to="/overview" className="gh-tab-link">
          <BookIcon size={16} />
          Overview
        </NavLink>
        <NavLink to="/repositories" className="gh-tab-link">
          <RepoIcon size={16} />
          Repositories <span className="gh-pill">{repositoryCount}</span>
        </NavLink>
        <NavLink to="/projects" className="gh-tab-link">
          <ProjectIcon size={16} />
          Projects
        </NavLink>
        <NavLink to="/packages" className="gh-tab-link">
          <PackageIcon size={16} />
          Packages
        </NavLink>
        <NavLink to="/stars" className="gh-tab-link">
          <StarIcon size={16} />
          Stars
        </NavLink>
      </nav>

      <div
        className={`gh-sidebar-backdrop ${isSidebarOpen ? "open" : ""}`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden={!isSidebarOpen}
      />
      <aside className={`gh-sidebar ${isSidebarOpen ? "open" : ""}`} aria-label="Sidebar menu">
        <div className="gh-sidebar-header">
          <img src={githubMarkWhite} alt="GitHub" className="gh-sidebar-logo" />
          <button type="button" className="gh-sidebar-close" onClick={() => setIsSidebarOpen(false)}>
            <XIcon size={18} />
          </button>
        </div>

        <div className="gh-sidebar-links">
          <NavLink to="/home" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <HomeIcon size={16} />
            Home
          </NavLink>
          <NavLink to="/issues" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <IssueOpenedIcon size={16} />
            Issues
          </NavLink>
          <NavLink to="/pull-requests" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <GitPullRequestIcon size={16} />
            Pull requests
          </NavLink>
          <NavLink to="/repositories" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <RepoIcon size={16} />
            Repositories
          </NavLink>
          <NavLink to="/projects" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <ProjectIcon size={16} />
            Projects
          </NavLink>
          <NavLink to="/discussions" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <BookIcon size={16} />
            Discussions
          </NavLink>
          <NavLink to="/codespaces" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <SidebarExpandIcon size={16} />
            Codespaces
          </NavLink>
          <NavLink to="/copilot" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <CopilotIcon size={16} />
            Copilot
          </NavLink>
        </div>

        <div className="gh-sidebar-divider" />

        <div className="gh-sidebar-links">
          <NavLink to="/explore" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <SearchIcon size={16} />
            Explore
          </NavLink>
          <NavLink to="/marketplace" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <PackageIcon size={16} />
            Marketplace
          </NavLink>
          <NavLink to="/mcp-registry" className="gh-sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <McpIcon size={16} />
            MCP registry
          </NavLink>
        </div>

        <div className="gh-sidebar-divider" />

        <div className="gh-sidebar-repos">
          <header>
            <h4>Top repositories</h4>
            <SearchIcon size={16} />
          </header>
          {topRepositories.length === 0 ? (
            <div className="gh-sidebar-repo-link gh-sidebar-repo-empty">None</div>
          ) : (
            topRepositories.map((repo) => (
              <NavLink
                key={repo._id}
                to={`/repositories/${repo._id}`}
                className="gh-sidebar-repo-link"
                onClick={() => setIsSidebarOpen(false)}
              >
                <span className="gh-sidebar-repo-dot" />
                {username}/{repo.name}
              </NavLink>
            ))
          )}
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
