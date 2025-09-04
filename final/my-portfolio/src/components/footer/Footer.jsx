import './Footer.css';

function Footer({ openModal }) {
  return (
    <footer
      className="footer"
      role="contentinfo"
      aria-label="Footer"
    >
      <p aria-label="Copyright information">
        &copy; Anusha Kulkarni. All rights reserved.
      </p>
      <div
        className="social-links"
        role="navigation"
        aria-label="Social media links"
      >
        <a
          href="https://www.linkedin.com/in/kulkarnianusha/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit LinkedIn profile"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/kulkarni-anusha"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit GitHub profile"
        >
          GitHub
        </a>
        <button
          onClick={openModal}
          aria-label="Open contact form"
          role="button"
        >
          Contact
        </button>
      </div>
    </footer>
  );
}

export default Footer;