import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-brand">
            Trinity <span>Digital</span>
          </h3>
          <p className="footer-text">
            Building digital experiences for churches, schools, and small
            businesses that strengthen communities.
          </p>
        </div>

        <div>
          <h4>Get in Touch</h4>
          <div className="footer-links">
            <a
              href="mailto:jerryjeremiah888@gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              <Mail size={16} />
              jerryjeremiah888@gmail.com
            </a>

            <a
              href="https://wa.me/27630327420"
              target="_blank"
              rel="noreferrer"
            >
              <Phone size={16} />
              WhatsApp: +27 63 032 7420
            </a>

            <div>
              <Phone size={16} />
              <span>Calls: +263 71 761 3044 / +27 63 032 7420</span>
            </div>

            <div>
              <MapPin size={16} />
              <span>Serving communities across South Africa and Zimbabwe</span>
            </div>
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <div className="footer-nav">
            <a href="#portfolio">Portfolio</a>
            <a href="#mission">Our Mission</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} Trinity Digital. Crafted with care for
          communities.
        </p>
      </div>
    </footer>
  );
};

export default Footer;