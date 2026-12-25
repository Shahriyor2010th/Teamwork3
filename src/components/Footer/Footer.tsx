
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <h2 className="footer-heading">
          Attend is the Modern Finance
          <br />
          Platform Created for
          <br />
          Physicians, by Physicians
        </h2>

        <div className="footer-divider"></div>

        <div className="footer-content">
          <div className="footer-contact">
            <h4>Contact</h4>
            <a href="mailto:contact@helloattend.com">
              contact@helloattend.com
            </a>
            <p>New York, NY</p>
          </div>

          <div className="footer-company">
            <h4>Company</h4>
            <a href="#">Solutions</a>
            <a href="#">Learn</a>
            <a href="#">Our Mission</a>
          </div>

          <div className="footer-social">
            <h4>Social</h4>
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">TikTok</a>
            <a href="#">LinkedIn</a>
            <a href="#">Reddit</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Copyright 2026 Attend</span>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>

      </div>
    </footer>
  );
}
