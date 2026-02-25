import React, { useMemo, useState } from "react";
import {
  BellIcon,
  ChevronDownIcon,
  LightBulbIcon,
  MailIcon,
  SearchIcon,
} from "@primer/octicons-react";
import { useAuth } from "../../authContext.jsx";

const data = [];

const Notifications = () => {
  const { userProfile } = useAuth();
  const username = userProfile?.username || "user";
  const profilePicture = userProfile?.profilePicture || "";

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [groupBy, setGroupBy] = useState("Date");
  const [showGroupMenu, setShowGroupMenu] = useState(false);
  const [selected, setSelected] = useState([]);

  const filtered = useMemo(() => {
    let result = [...data];
    if (activeTab === "Unread") {
      result = result.filter((n) => !n.read);
    }
    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (n) => n.repo.toLowerCase().includes(query) || n.title.toLowerCase().includes(query)
      );
    }
    return result;
  }, [activeTab, search]);

  const toggleSelected = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    if (selected.length === filtered.length) {
      setSelected([]);
      return;
    }
    setSelected(filtered.map((entry) => entry.id));
  };

  return (
    <section className="notifications-page">
      <aside className="notifications-sidebar">
        <h2>Notifications</h2>

        <div className="notifications-nav">
          <button type="button" className="notifications-nav-item active">
            Inbox <span>{filtered.length}</span>
          </button>
          <button type="button" className="notifications-nav-item">Saved</button>
          <button type="button" className="notifications-nav-item">Done</button>
        </div>

        <div className="notifications-divider" />

        <div className="notifications-filters">
          <h3>Filters</h3>
          <button type="button">Assigned</button>
          <button type="button">Participating</button>
          <button type="button">Mentioned</button>
          <button type="button">Team mentioned</button>
          <button type="button">Review requested</button>
          <button type="button">Add new filter</button>
        </div>

        <div className="notifications-divider" />

        <div className="notifications-filters">
          <h3>Repositories</h3>
          <button type="button">None</button>
        </div>
      </aside>

      <main className="notifications-main">
        <div className="notifications-toolbar">
          <div className="notifications-tabs">
            <button
              type="button"
              className={activeTab === "All" ? "active" : ""}
              onClick={() => setActiveTab("All")}
            >
              All
            </button>
            <button
              type="button"
              className={activeTab === "Unread" ? "active" : ""}
              onClick={() => setActiveTab("Unread")}
            >
              Unread
            </button>
          </div>

          <label className="notifications-search">
            <SearchIcon size={14} />
            <input
              type="text"
              placeholder="Search notifications"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <div className="notifications-groupby">
            <button type="button" onClick={() => setShowGroupMenu((prev) => !prev)}>
              Group by: {groupBy} <ChevronDownIcon size={12} />
            </button>
            {showGroupMenu ? (
              <div className="notifications-menu">
                {["Date", "Repository"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setGroupBy(option);
                      setShowGroupMenu(false);
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <section className="notifications-list-card">
          <header>
            <label>
              <input
                type="checkbox"
                checked={filtered.length > 0 && selected.length === filtered.length}
                onChange={toggleSelectAll}
              />
              Select all
            </label>
          </header>

          <div className="notifications-list">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <article key={item.id} className="notifications-item">
                  <div className="notifications-item-left">
                    <span className={item.read ? "state-dot" : "state-dot unread"} />
                    <input
                      type="checkbox"
                      checked={selected.includes(item.id)}
                      onChange={() => toggleSelected(item.id)}
                    />
                    <MailIcon size={16} />
                    <div>
                      <h4>{item.repo}</h4>
                      <p>{item.title}</p>
                    </div>
                  </div>
                  <div className="notifications-item-meta">
                    <span>{item.reason}</span>
                    {profilePicture ? (
                      <img src={profilePicture} alt={username} />
                    ) : (
                      <div className="notifications-avatar-fallback">
                        <BellIcon size={12} />
                      </div>
                    )}
                    <span>on {item.date}</span>
                  </div>
                </article>
              ))
            ) : (
              <article className="notifications-item">
                <div className="notifications-item-left">
                  <div>
                    <h4>None</h4>
                    <p>You have no notifications.</p>
                  </div>
                </div>
              </article>
            )}
          </div>
        </section>

        <footer className="notifications-footer">
          <p>
            <LightBulbIcon size={14} /> ProTip! Filter by is:read then bulk select and mark all as
            <button type="button">Done</button> to clean up your inbox.
          </p>
          <div>
            <span>{filtered.length === 0 ? "0-0 of 0" : `1-${filtered.length} of ${filtered.length}`}</span>
            <button type="button" disabled>
              Prev
            </button>
            <button type="button" disabled>
              Next
            </button>
          </div>
        </footer>
      </main>
    </section>
  );
};

export default Notifications;
