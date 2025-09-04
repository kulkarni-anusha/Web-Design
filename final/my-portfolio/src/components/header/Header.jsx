import GlobalNav from "../nav/GlobalNav";
import Theme from "../theme/Theme";
import logo from "../../images/logo.png";
import "./Header.css";

function Header({ pageChange }) {
  const handleLogoClick = () => {
    pageChange('Home');
  };

  return (
    <header
      className="header"
      role="banner"
      aria-label="Site header"
    >
      <a
        href="#main-content"
        className="skip-to-content"
        aria-label="Skip to main content"
      >
        Skip to main content
      </a>
      <div
        className="logo-container"
        role="presentation"
        onClick={handleLogoClick}
        style={{ cursor: 'pointer' }}
      >
        <img
          src={logo}
          alt="A logo design featuring 'AK' text in white against a dark green background with light green curved leaf or wing-like elements"
          className="header-logo"
          aria-label="Click to go to homepage"
        />
      </div>
      <div
        className="header-title"
        role="heading"
        aria-level="1"
      >
        <h1>Anusha Kulkarni</h1>
      </div>
      <GlobalNav
        className="header-menu"
        onPageChange={pageChange}
        aria-label="Main navigation"
      />
      <Theme
        aria-label="Theme toggle"
      />
    </header>
  );
}

export default Header;