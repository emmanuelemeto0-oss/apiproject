import "./App.css";
import UserList from "./components/UserList.jsx";

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#directory" aria-label="User Directory home">
          <span className="brand-mark" aria-hidden="true">
            U
          </span>
          <span>User Directory</span>
        </a>
        <span className="topbar-note">People, all in one place</span>
      </header>

      <main id="directory" className="main-content">
        <section className="intro" aria-labelledby="page-title">
          <div className="intro-copy">
            <p className="eyebrow">DIRECTORY / TEAM</p>
            <h1 id="page-title">The people behind the names.</h1>
            <p className="intro-description">
              Browse the directory, find a teammate, and get in touch.
            </p>
          </div>
          <div className="intro-stamp" aria-hidden="true">
            <span>PEOPLE</span>
            <span>INDEX</span>
            <b>01</b>
          </div>
        </section>

        <UserList />
      </main>

      <footer className="site-footer">
        <span>USER DIRECTORY</span>
        <span>Made for better introductions</span>
      </footer>
    </div>
  );
}

export default App;
