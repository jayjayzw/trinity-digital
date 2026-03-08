import { Link } from "react-router-dom";
import portfolioShop from "@/assets/portfolio-shop.jpg";

const PortfolioBusiness = () => {
  return (
    <section className="sample-site sample-business">
      <div className="sample-hero">
        <div className="container sample-hero-grid">
          <div>
            <p className="sample-badge">Business Website Example</p>
            <h1>The Corner Market</h1>
            <p className="sample-lead">
              A clean local business website designed to build trust, showcase
              products, and help customers connect with the brand online.
            </p>
            <div className="sample-actions">
              <a href="#products" className="primary-btn">
                View Products
              </a>
              <a href="#contact-business" className="secondary-btn">
                Contact Us
              </a>
            </div>
          </div>

          <div className="sample-image-wrap">
            <img
              src={portfolioShop}
              alt="The Corner Market"
              className="sample-image"
            />
          </div>
        </div>
      </div>

      <div className="container sample-section">
        <div className="sample-card-grid">
          <div className="sample-card">
            <h3>Product Showcase</h3>
            <p>Highlight your best products and services in a clean layout.</p>
          </div>
          <div className="sample-card">
            <h3>Brand Story</h3>
            <p>Tell customers who you are and what makes your business special.</p>
          </div>
          <div className="sample-card">
            <h3>Customer Contact</h3>
            <p>Make it easy for people to call, message, or visit your shop.</p>
          </div>
        </div>
      </div>

      <div id="products" className="container sample-section">
        <div className="sample-panel">
          <h2>Featured Products</h2>
          <p>
            This example business website can show products, services, prices,
            contact details, and special promotions in a simple and modern way.
          </p>
        </div>
      </div>

      <div id="contact-business" className="container sample-section">
        <div className="sample-panel">
          <h2>Get in Touch</h2>
          <p>
            Customers can quickly find the business location, operating hours,
            WhatsApp details, and contact form on a website like this.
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

export default PortfolioBusiness;