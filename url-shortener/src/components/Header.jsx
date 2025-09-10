import { useLocation } from "wouter";

export default function Header() {
  const [location, setLocation] = useLocation();

  const handleTabClick = (path) => {
    setLocation(path);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">AS</div>
            <div className="logo-text">Afford Shortener</div>
          </div>
          <nav className="nav-tabs">
            <button 
              className={`nav-tab ${location === "/" ? "active" : ""}`}
              onClick={() => handleTabClick("/")}
              data-testid="tab-shortener"
            >
              URL Shortener
            </button>
            <button 
              className={`nav-tab ${location === "/statistics" ? "active" : ""}`}
              onClick={() => handleTabClick("/statistics")}
              data-testid="tab-statistics"
            >
              Statistics
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}