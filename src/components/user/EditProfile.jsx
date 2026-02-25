import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDownIcon } from "@primer/octicons-react";
import { useAuth } from "../../authContext.jsx";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const EditProfile = () => {
  const navigate = useNavigate();
  const { currentUser, userProfile, setUserProfile, refreshUserProfile } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [pronouns, setPronouns] = useState("Don't specify");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [displayLocalTime, setDisplayLocalTime] = useState(false);
  const [website, setWebsite] = useState("");
  const [socialLinks, setSocialLinks] = useState(["", "", "", ""]);
  const [repositories, setRepositories] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [isContribSettingsOpen, setIsContribSettingsOpen] = useState(false);
  const contribSettingsRef = useRef(null);

  const today = new Date();
  const currentYear = today.getFullYear();
  const yearOptions = [currentYear, currentYear - 1, currentYear - 2];
  const [selectedYear, setSelectedYear] = useState(currentYear);

  useEffect(() => {
    if (userProfile) {
      setUsername(userProfile.username || "");
      setEmail(userProfile.email || "");
      setProfilePicture(userProfile.profilePicture || "");
      setBio(userProfile.bio || "");
      setPronouns(userProfile.pronouns || "Don't specify");
      setCompany(userProfile.company || "");
      setLocation(userProfile.location || "");
      setDisplayLocalTime(Boolean(userProfile.displayLocalTime));
      setWebsite(userProfile.website || "");
      setSocialLinks(
        Array.isArray(userProfile.socialLinks) && userProfile.socialLinks.length
          ? [...userProfile.socialLinks, "", "", "", ""].slice(0, 4)
          : ["", "", "", ""]
      );
    }
  }, [userProfile]);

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
  }, [currentUser]);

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

  const userInitial = useMemo(() => {
    const base = username || userProfile?.username || "U";
    return base.trim().charAt(0).toUpperCase() || "U";
  }, [username, userProfile]);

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
  }, [currentYear, selectedYear]);

  const onFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfilePicture(typeof reader.result === "string" ? reader.result : "");
    };
    reader.readAsDataURL(file);
  };

  const onSocialLinkChange = (index, value) => {
    setSocialLinks((prev) => prev.map((link, currentIndex) => (currentIndex === index ? value : link)));
  };

  const saveProfile = async () => {
    if (!currentUser) {
      setMessage("User not found. Please log in again.");
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      const payload = {
        username: username.trim(),
        email: email.trim(),
        profilePicture: profilePicture.trim(),
      };
      if (password.trim()) payload.password = password.trim();

      const response = await fetch(`${API_BASE_URL}/updateProfile/${currentUser}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok) {
        setMessage(result.message || "Unable to update profile.");
        return;
      }

      setUserProfile({
        ...result,
        bio,
        pronouns,
        company,
        location,
        displayLocalTime,
        website,
        socialLinks: socialLinks.filter(Boolean),
      });
      await refreshUserProfile();
      setPassword("");
      navigate("/overview");
    } catch {
      setMessage("Unable to update profile right now.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="app-page edit-profile-page">
      <div className="overview-layout edit-overview-layout">
        <aside className="overview-sidebar">
          <div className="profile-card">
            <div className="edit-profile-avatar-wrap edit-profile-avatar-wrap-inline">
              <div className="edit-profile-avatar">
                {profilePicture ? (
                  <img src={profilePicture} alt="Profile" className="edit-profile-avatar-image" />
                ) : (
                  <span>{userInitial}</span>
                )}
              </div>
            </div>

            <form
              className="edit-profile-form"
              onSubmit={(event) => {
                event.preventDefault();
                saveProfile();
              }}
            >
              <label>
                Name
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
              </label>

              <label>
                Bio
                <textarea
                  placeholder="Add a bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="edit-profile-bio"
                />
              </label>
              <p className="edit-profile-tip">You can @mention other users and organizations to link to them.</p>

              <label>
                Pronouns
                <select value={pronouns} onChange={(e) => setPronouns(e.target.value)}>
                  <option>Don't specify</option>
                  <option>she/her</option>
                  <option>he/him</option>
                  <option>they/them</option>
                </select>
              </label>

              <input type="text" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
              <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />

              <label className="edit-profile-checkbox">
                <input
                  type="checkbox"
                  checked={displayLocalTime}
                  onChange={(e) => setDisplayLocalTime(e.target.checked)}
                />
                Display current local time
              </label>

              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <input type="url" placeholder="Website" value={website} onChange={(e) => setWebsite(e.target.value)} />

              <label>
                Profile picture URL
                <input
                  type="url"
                  placeholder="https://example.com/avatar.png"
                  value={profilePicture}
                  onChange={(e) => setProfilePicture(e.target.value)}
                />
              </label>
              <label>
                Or upload a profile picture
                <input type="file" accept="image/*" onChange={onFileSelect} />
              </label>

              <label>
                New password (optional)
                <input
                  type="password"
                  placeholder="Leave blank to keep current password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>

              <div className="edit-profile-socials">
                <h3>Social accounts</h3>
                {socialLinks.map((link, index) => (
                  <input
                    key={`social-${index}`}
                    type="url"
                    placeholder={`Link to social profile ${index + 1}`}
                    value={link}
                    onChange={(e) => onSocialLinkChange(index, e.target.value)}
                  />
                ))}
              </div>

              {message ? <p className="app-muted">{message}</p> : null}

              <div className="edit-profile-actions">
                <button type="submit" className="app-button" disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save"}
                </button>
                <button
                  type="button"
                  className="app-button ghost"
                  onClick={() => navigate("/overview")}
                  disabled={isSaving}
                >
                  Cancel
                </button>
              </div>
            </form>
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
                <span>{repositories.length > 0 ? `Created ${repositories.length} repositories` : "None"}</span>
              </div>
              {repositories.slice(0, 2).map((repo) => (
                <div key={repo._id} className="contrib-activity-item">
                  <strong>
                    <Link to="/repositories" className="profile-link">{`${username}/${repo.name}`}</Link>
                  </strong>
                  <span>{repo.visibility ? "Public" : "Private"}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default EditProfile;
