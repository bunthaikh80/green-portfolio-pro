export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="muted">
          © {new Date().getFullYear()} Green Portfolio
        </span>
        <a className="link" href="#home">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
