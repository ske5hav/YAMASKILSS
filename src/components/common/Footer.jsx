
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <strong>YaMaSkill’s</strong>

        <span>Skills Matrix · Training · Yamazumi</span>

        <span>
          © {new Date().getFullYear()} YaMaSkill’s. Demo data only.
        </span>
      </div>
    </footer>
  );
}

