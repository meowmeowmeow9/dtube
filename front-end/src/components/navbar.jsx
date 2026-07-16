import { useState } from "react";
import "./navbar.css";


const TABS = ["Home", "Trending", "Subscriptions", "Library"];

export default function Navbar({
  notifications = 3,
  initials = "JC",
  channel = "ch. 04",
  online = 88,
  onSearch = () => {},
  onUpload = () => {},
  onTabChange = () => {},
}) {
  const [activeTab, setActiveTab] = useState("Home");
  const [query, setQuery] = useState("");
  const [activeButton, setActiveButton] = useState("");

  const handleSubmit = () => {
    if (query.trim()) onSearch(query.trim());
    fetch("")
  };

  

  const handleTab = (tab) => {
    setActiveTab(tab);
    onTabChange(tab);

  };


  return (
    <header className="rn">
      <div className="rn-top">
        

        <a className="rn-brand" href="/" aria-label="JAYC home">
          <span className="rn-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M6 4l14 8-14 8z" />
            </svg>
          </span>
          <span className="rn-wordmark">JAYC</span>
          <span className="rn-tv">tv</span>
        </a>

        <div className="rn-search">
          <div className="rn-search-field">
            <input
              className="rn-search-input"
              type="search"
              placeholder="type to search"
              aria-label="Search videos"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            <span className="rn-cursor" aria-hidden="true">_</span>
          </div>
          <button className="rn-go" onClick={handleSubmit}>Go</button>
        </div>

        <div className="rn-actions">
          <button className="rn-ibtn" aria-label="Upload video" onClick={onUpload}>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="6" width="13" height="12" rx="1" />
              <path d="M16 10l5-3v10l-5-3M9.5 9.5v5M7 12h5" />
            </svg>
          </button>
          <button className="rn-ibtn" aria-label={`Notifications, ${notifications} unread`}>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0" />
            </svg>
            {notifications > 0 && <span className="rn-badge">{notifications}</span>}
          </button>
          <a className="rn-avatar" href="/account" aria-label="Your account">{initials}</a>
        </div>
      </div>

      <nav className="rn-tabs" aria-label="Primary" id="">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`rn-tab${tab === activeTab ? " is-active" : ""}`}
            aria-current={tab === activeTab ? "page" : undefined}
            onClick={() => handleTab(tab)}
          >
           
            {tab}
          </button>
        ))}
      </nav>
    </header>
  );
}