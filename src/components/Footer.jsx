import "./Footer";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* LEFT */}
        <div className="footer-brand">
          <h3>InkFlow</h3>
          <p>Write. Share. Inspire.</p>
        </div>

        {/* RIGHT */}
        <div className="footer-copy">
          <p>© {new Date().getFullYear()} InkFlow</p>
          <span>All rights reserved</span>
        </div>

      </div>
    </footer>
  );
}
