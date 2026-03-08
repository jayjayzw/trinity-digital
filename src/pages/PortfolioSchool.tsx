import { Link } from "react-router-dom";
import portfolioSchool from "@/assets/portfolio-school.jpg";

const PortfolioSchool = () => {
  return (
    <section className="sample-site sample-school">
      <div className="sample-hero">
        <div className="container sample-hero-grid">
          <div>
            <p className="sample-badge">School Website Example</p>
            <h1>Bright Horizons Academy</h1>
            <p className="sample-lead">
              A simple and modern school website designed for communication,
              parent engagement, student resources, and school updates.
            </p>
            <div className="sample-actions">
              <a href="#resources" className="primary-btn">
                Student Resources
              </a>
              <a href="#announcements" className="secondary-btn">
                Announcements
              </a>
            </div>
          </div>

          <div className="sample-image-wrap">
            <img
              src={portfolioSchool}
              alt="Bright Horizons Academy"
              className="sample-image"
            />
          </div>
        </div>
      </div>

      <div className="container sample-section">
        <div className="sample-card-grid">
          <div className="sample-card">
            <h3>Parent Portal</h3>
            <p>Keep parents informed about notices, events, and school news.</p>
          </div>
          <div className="sample-card">
            <h3>School Calendar</h3>
            <p>Display important dates, exam periods, and school activities.</p>
          </div>
          <div className="sample-card">
            <h3>Student Resources</h3>
            <p>Provide easy access to materials, forms, and useful information.</p>
          </div>
        </div>
      </div>

      <div id="resources" className="container sample-section">
        <div className="sample-panel">
          <h2>Learning Resources</h2>
          <p>
            This example school website can include study resources, notices,
            academic information, and communication tools for students and
            parents.
          </p>
        </div>
      </div>

      <div id="announcements" className="container sample-section">
        <div className="sample-panel">
          <h2>Announcements</h2>
          <p>
            Schools can use this space for term updates, newsletters, exam
            reminders, and important notices.
          </p>
        </div>
      </div>

      <div className="container sample-section">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </div>
    </section>
  );
};

export default PortfolioSchool;