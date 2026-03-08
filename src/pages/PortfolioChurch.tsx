import { Link } from "react-router-dom";
import portfolioChurch from "@/assets/portfolio-church.jpg";

const PortfolioChurch = () => {
  return (
    <section className="sample-site sample-church">
      <div className="sample-hero">
        <div className="container sample-hero-grid">
          <div>
            <p className="sample-badge">Church Website Example</p>
            <h1>Grace Community Church</h1>
            <p className="sample-lead">
              A warm and welcoming church website designed to help people stay
              connected through sermons, events, giving, and community updates.
            </p>
            <div className="sample-actions">
              <a href="#ministries" className="primary-btn">
                Explore Ministries
              </a>
              <a href="#sermons" className="secondary-btn">
                View Sermons
              </a>
            </div>
          </div>

          <div className="sample-image-wrap">
            <img
              src={portfolioChurch}
              alt="Grace Community Church"
              className="sample-image"
            />
          </div>
        </div>
      </div>

      <div className="container sample-section">
        <div className="sample-card-grid">
          <div className="sample-card">
            <h3>Sunday Service</h3>
            <p>Join us every Sunday at 9:00 AM for worship and fellowship.</p>
          </div>
          <div className="sample-card">
            <h3>Online Giving</h3>
            <p>Support the ministry through a secure and simple giving page.</p>
          </div>
          <div className="sample-card">
            <h3>Community Events</h3>
            <p>Stay informed about youth events, prayer meetings, and outreach.</p>
          </div>
        </div>
      </div>

      <div id="ministries" className="container sample-section">
        <div className="sample-panel">
          <h2>Ministries</h2>
          <p>
            This example church website can include pages for worship teams,
            youth ministry, children’s church, women’s fellowship, and outreach
            programs.
          </p>
        </div>
      </div>

      <div id="sermons" className="container sample-section">
        <div className="sample-panel">
          <h2>Sermon Archive</h2>
          <p>
            A sermon section can help members and visitors revisit weekly
            messages through video, audio, and written notes.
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

export default PortfolioChurch;