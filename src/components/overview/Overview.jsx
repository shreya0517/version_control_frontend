import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDownIcon } from "@primer/octicons-react";
import { useAuth } from "../../authContext.jsx";

const Overview = () => {
  const { userProfile, currentUser } = useAuth();
  const username = userProfile?.username || "user";
  const profilePicture = userProfile?.profilePicture || "";
  const userInitial = username.trim().charAt(0).toUpperCase() || "U";
  const followingCount = Array.isArray(userProfile?.followedUsers) ? userProfile.followedUsers.length : 0;
  const followerCount = Array.isArray(userProfile?.followers) ? userProfile.followers.length : 0;
  const [repositories, setRepositories] = useState([]);
  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const today = new Date();
  const currentYear = today.getFullYear();
  const yearOptions = [currentYear, currentYear - 1, currentYear - 2];
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [isContribSettingsOpen, setIsContribSettingsOpen] = useState(false);
  const contribSettingsRef = useRef(null);

  useEffect(() => {
    const fetchRepositories = async () => {
      if (!currentUser) {
        setRepositories([]);
        return;
      }

      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE_URL}/repo/user/${currentUser}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (!response.ok) {
          setRepositories([]);
          return;
        }
        const data = await response.json();
        setRepositories(Array.isArray(data?.repositories) ? data.repositories : []);
      } catch {
        setRepositories([]);
      }
    };

    fetchRepositories();
  }, [API_BASE_URL, currentUser]);

  useEffect(() => {
    const closeOnOutside = (event) => {
      if (!contribSettingsRef.current || contribSettingsRef.current.contains(event.target)) {
        return;
      }
      setIsContribSettingsOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutside);
    return () => document.removeEventListener("mousedown", closeOnOutside);
  }, []);

  const { contributionCells, monthLabels, totalContributions } = useMemo(() => {
    const daysInRange = 365;
    const totalWeeks = 53;

    const getStartOfWeek = (date) => {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      start.setDate(start.getDate() - start.getDay());
      return start;
    };

    const addDays = (date, days) => {
      const next = new Date(date);
      next.setDate(next.getDate() + days);
      return next;
    };

    const endDate = selectedYear === currentYear ? new Date(today) : new Date(selectedYear, 11, 31);
    endDate.setHours(0, 0, 0, 0);
    const startDate = addDays(endDate, -(daysInRange - 1));
    const gridStartDate = getStartOfWeek(startDate);

    const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "short" });
    const labels = [];
    const seenMonths = new Set();

    for (let weekIndex = 0; weekIndex < totalWeeks; weekIndex += 1) {
      const weekDate = addDays(gridStartDate, weekIndex * 7);
      const monthKey = `${weekDate.getFullYear()}-${weekDate.getMonth()}`;
      const isStartMonth = weekIndex === 0;
      const isMonthStartWindow = weekDate.getDate() <= 7;
      if ((isStartMonth || isMonthStartWindow) && !seenMonths.has(monthKey)) {
        seenMonths.add(monthKey);
        labels.push({ label: monthFormatter.format(weekDate), weekIndex });
      }
    }

    const computeCount = (date) => {
      const seed = date.getDate() * 13 + (date.getMonth() + 1) * 17 + date.getFullYear() * 19;
      const roll = seed % 100;
      if (roll < 80) return 0;
      if (roll < 90) return 1;
      if (roll < 96) return 2;
      if (roll < 99) return 4;
      return 7;
    };

    let total = 0;
    const cells = Array.from({ length: totalWeeks * 7 }, (_, index) => {
      const date = addDays(gridStartDate, index);
      const inRange = date >= startDate && date <= endDate;
      const count = inRange ? computeCount(date) : 0;
      total += count;

      let level = 0;
      if (count >= 1 && count <= 2) level = 1;
      if (count >= 3 && count <= 4) level = 2;
      if (count >= 5 && count <= 7) level = 3;
      if (count >= 8) level = 4;

      return {
        id: date.getTime(),
        level,
        count,
        dateLabel: date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
      };
    });

    return { contributionCells: cells, monthLabels: labels, totalContributions: total };
  }, [currentYear, selectedYear, today]);

  return (
    <section className="app-page overview-page">
      <div className="overview-layout">
        <aside className="overview-sidebar">
          <div className="profile-card">
            <div className="profile-avatar">
              <div className="profile-avatar-ring">
                {profilePicture ? (
                  <img src={profilePicture} alt={username} className="profile-avatar-image" />
                ) : (
                  <span className="profile-avatar-initial">{userInitial}</span>
                )}
              </div>
              <button type="button" className="profile-status" aria-label="Status">:)</button>
            </div>
            <div className="profile-meta">
              <h2>{username}</h2>
              <p>@{username}</p>
            </div>
            <Link to="/edit-profile" className="app-button ghost full">Edit profile</Link>
            <div className="profile-follow">
              <Link to="/followers" className="profile-link">
                <strong>{followerCount}</strong> followers
              </Link>
              <span className="profile-dot">.</span>
              <Link to="/following" className="profile-link">
                <strong>{followingCount}</strong> following
              </Link>
            </div>
          </div>

          <div className="profile-card">
            <header className="profile-card-header">
              <h3>Achievements</h3>
            </header>
            <div className="achievement-badge">
              <span className="achievement-core">A</span>
              <div>
                <p>Account starter</p>
                <span className="app-muted">{currentYear}</span>
              </div>
            </div>
          </div>
        </aside>

        <section className="overview-main">
          <div className="overview-header">
            <h1 className="app-section-title">Popular repositories</h1>
            <button className="link-button">Customize your pins</button>
          </div>

          <div className="repo-grid">
            {repositories.length > 0 ? (
              repositories.slice(0, 6).map((repo) => (
                <article className="repo-card" key={repo._id}>
                  <header>
                    <h3>{repo.name}</h3>
                    <span className="repo-visibility">{repo.visibility ? "Public" : "Private"}</span>
                  </header>
                  <p>{repo.description || "No description"}</p>
                  <div className="repo-meta">
                    <span className="repo-dot teal" />
                    <span>{repo.visibility ? "Public repository" : "Private repository"}</span>
                  </div>
                </article>
              ))
            ) : (
              <article className="repo-card">
                <header>
                  <h3>None</h3>
                  <span className="repo-visibility">Empty</span>
                </header>
                <p>No repositories found for this account.</p>
              </article>
            )}
          </div>

          <div className="contrib-card contrib-graph-card">
            <div className="contrib-graph-main">
              <header className="contrib-graph-header">
                <h3>{totalContributions} contributions in the last year</h3>
                <div className="contrib-settings-wrap" ref={contribSettingsRef}>
                  <button
                    className="contrib-settings"
                    type="button"
                    onClick={() => setIsContribSettingsOpen((prev) => !prev)}
                  >
                    Contribution settings <ChevronDownIcon size={12} />
                  </button>
                  {isContribSettingsOpen ? (
                    <div className="contrib-settings-menu">
                      <section>
                        <h4>Private contributions</h4>
                        <p>
                          Turning on private contributions will show anonymized private activity on your profile.
                        </p>
                      </section>
                      <section>
                        <h4>Activity overview</h4>
                        <p>
                          Turning on the activity overview will show an overview of your activity across organizations and repositories.
                        </p>
                      </section>
                    </div>
                  ) : null}
                </div>
              </header>

              <div className="contrib-graph-box">
                <div className="contrib-month-row" aria-hidden="true">
                  {monthLabels.map((month) => (
                    <span key={`${month.label}-${month.weekIndex}`} style={{ gridColumnStart: month.weekIndex + 1 }}>
                      {month.label}
                    </span>
                  ))}
                </div>

                <div className="contrib-graph-grid-wrap">
                  <div className="contrib-day-labels" aria-hidden="true">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                  </div>
                  <div className="contrib-grid github-like-grid">
                    {contributionCells.map((cell) => (
                      <span
                        key={cell.id}
                        className={`contrib-cell level-${cell.level}`}
                        title={`${cell.count} contributions on ${cell.dateLabel}`}
                        aria-label={`${cell.count} contributions on ${cell.dateLabel}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="contrib-graph-footer">
                  <button className="contrib-help" type="button">Learn how we count contributions</button>
                  <div className="contrib-legend">
                    <span>Less</span>
                    <span className="legend-dot level-0" />
                    <span className="legend-dot level-1" />
                    <span className="legend-dot level-2" />
                    <span className="legend-dot level-3" />
                    <span className="legend-dot level-4" />
                    <span>More</span>
                  </div>
                </div>
              </div>
            </div>

            <aside className="contrib-year-rail" aria-label="Contribution years">
              {yearOptions.map((year) => (
                <button
                  key={year}
                  type="button"
                  className={`contrib-year ${selectedYear === year ? "active" : ""}`}
                  onClick={() => setSelectedYear(year)}
                >
                  {year}
                </button>
              ))}
            </aside>
          </div>

          <div className="contrib-card">
            <header>
              <h3>Contribution activity</h3>
            </header>
            <div className="contrib-activity">
              <div className="contrib-activity-item">
                <strong>{new Date().toLocaleString("en-US", { month: "long", year: "numeric" })}</strong>
                <span>None</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default Overview;
