import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <a href="#" className="brand">
          Trinity <span>Digital</span>
        </a>

        <div className="nav-links desktop-nav">
          <a href="#portfolio">Portfolio</a>
          <a href="#mission">Mission</a>
          <a href="#contact" className="nav-button">
            Get in Touch
          </a>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="mobile-nav">
          <a href="#portfolio" onClick={() => setIsOpen(false)}>
            Portfolio
          </a>
          <a href="#mission" onClick={() => setIsOpen(false)}>
            Mission
          </a>
          <a href="#contact" className="nav-button" onClick={() => setIsOpen(false)}>
            Get in Touch
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;