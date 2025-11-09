import "./Footer.css";
import LogoIcon from "./assets/logo.png";

const Footer = () => {
  return (
    <div>
      <div>
        <img src={LogoIcon} className="footer-logo" alt="Logo Icon" />
        <p className="footer-title">Enver</p>
      </div>

      <div className="footer-links">
        <a href="#" className="support-link">Support</a>
        <a href="#" className="privacy-link">Privacy Policy</a>
        <a href="#" className="terms-link">Terms and Conditions</a>
      </div>

      <p className="footer-text">© 2020 Enver, All Rights Reserved</p>
    </div>
  );
};

export default Footer;
