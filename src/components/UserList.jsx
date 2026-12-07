import { useEffect, useState } from "react";
import axios from "axios";

const USERS_API = "https://jsonplaceholder.typicode.com/users";

const avatarColors = ["sage", "coral", "blue", "yellow", "lilac"];

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function UserDetails({ user, onClose }) {
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="user-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close details"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <div
          className={`avatar avatar-${avatarColors[(user.id - 1) % avatarColors.length]} modal-avatar`}
        >
          {getInitials(user.name)}
        </div>
        <p className="eyebrow">CONTACT PROFILE</p>
        <h2 id="modal-title">{user.name}</h2>
        <p className="modal-company">{user.company.name}</p>
        <dl className="detail-list">
          <div>
            <dt>Address</dt>
            <dd>
              {user.address.suite}, {user.address.street}
              <br />
              {user.address.city}, {user.address.zipcode}
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${user.phone}`}>{user.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd>
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noreferrer"
              >
                {user.website}
              </a>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

function UserList() {
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await axios.get(USERS_API, {
          signal: controller.signal,
        });
        setListOfUsers(response.data);
        setError("");
      } catch {
        if (!controller.signal.aborted) {
          setError(
            "We couldn’t load the directory. Check your connection and try again.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  const filteredUsers = listOfUsers.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  return (
    <section className="directory-section" aria-label="User directory">
      <div className="directory-toolbar">
        <div className="directory-count" aria-live="polite">
          <strong>
            {loading ? "—" : filteredUsers.length.toString().padStart(2, "0")}
          </strong>
          <span>{searchTerm ? "MATCHING PEOPLE" : "PEOPLE IN DIRECTORY"}</span>
        </div>
        <label className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <span className="visually-hidden">Search users by name</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Find someone..."
          />
          {searchTerm && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
        </label>
      </div>

      {loading && (
        <div className="state-panel" role="status">
          <span className="loading-spinner" aria-hidden="true" />
          <p>Loading users...</p>
        </div>
      )}

      {!loading && error && (
        <div className="state-panel error-panel" role="alert">
          <span className="state-symbol" aria-hidden="true">
            !
          </span>
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            Reload directory
          </button>
        </div>
      )}

      {!loading && !error && filteredUsers.length === 0 && (
        <div className="state-panel empty-panel">
          <span className="state-symbol" aria-hidden="true">
            ?
          </span>
          <p>No people found for “{searchTerm}”.</p>
          <span>Try another name or clear your search.</span>
        </div>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <div className="user-grid">
          {filteredUsers.map((user) => (
            <button
              className="user-card"
              type="button"
              key={user.id}
              onClick={() => setSelectedUser(user)}
              aria-label={`View details for ${user.name}`}
            >
              <span className="card-topline">
                <span className="card-index">
                  {String(user.id).padStart(2, "0")}
                </span>
                <svg
                  className="card-arrow"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </span>
              <span
                className={`avatar avatar-${avatarColors[(user.id - 1) % avatarColors.length]}`}
              >
                {getInitials(user.name)}
              </span>
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
              <span className="card-rule" />
              <span className="company-label">COMPANY</span>
              <span className="company-name">{user.company.name}</span>
            </button>
          ))}
        </div>
      )}

      {selectedUser && (
        <UserDetails
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </section>
  );
}

export default UserList;
