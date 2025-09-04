import { useState, useEffect, useRef } from "react";
import "./GlobalNav.css";
import menuIcon from "../../images/menu.png";

function GlobalNav({ className, onPageChange }) {
  const menu = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about.html",
    },
    {
      name: "Projects",
      path: "/projects.html",
    },
    {
      name: "Experience",
      path: "/experience.html",
    },
  ];

  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleItemClick = (pageName) => {
    onPageChange(pageName);
    setShowMenu(false);
  };

  return (
    <nav
      className={`nav ${className}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <button
        ref={buttonRef}
        className="nav-menu-button"
        onClick={() => setShowMenu(!showMenu)}
        aria-expanded={showMenu}
        aria-controls="nav-menu"
        aria-label="Toggle navigation menu"
      >
        <img
          src={menuIcon}
          alt="Menu icon"
          aria-hidden="true"
        />
      </button>
      <ul
        ref={menuRef}
        id="nav-menu"
        className={`nav-menu-list ${showMenu ? 'nav-menu-list--show' : ''}`}
        role="menubar"
        aria-label="Navigation menu"
        aria-hidden={!showMenu}
      >
        {menu.map((item) => (
          <li
            className="nav-menu-item"
            key={item.name}
            role="none"
          >
            <a
              className="nav-menu-link"
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleItemClick(item.name);
              }}
              role="menuitem"
              aria-current={item.name === "Home" ? "page" : undefined}
              tabIndex={showMenu ? 0 : -1}
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default GlobalNav;