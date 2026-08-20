export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <span className="footer-logo">EB</span>
          <span className="footer-copy">
            © {new Date().getFullYear()} Esha Bobby. Built with care.
          </span>
          <div className="footer-links">
            <a href="mailto:eshabobby11@gmail.com">Email</a>
            <a href="https://www.linkedin.com/in/esha-bobby-225bb6407" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/esha-bobby" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
