import FounderCard from "@/components/FounderCard";
import { founders } from "@/data/founders";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <div className="badge">
            <span className="badge-dot"></span>
            Boutique Digital Agency
          </div>

          <h1>
            Building Digital.
            <br />
            <span>Strengthening</span>
            <br />
            Community.
          </h1>

          <p>
            Trinity Digital builds websites, mobile apps, and digital platforms
            for churches, schools, and businesses that want to serve their
            communities better.
          </p>

          <div className="hero-services">
            <span>Websites</span>
            <span>Mobile Apps</span>
            <span>Digital Platforms</span>
          </div>

          <div className="hero-buttons">
            <a href="#portfolio" className="primary-btn">
              View Our Work
            </a>
            <a href="#mission" className="secondary-btn">
              Our Mission
            </a>
          </div>
        </div>

        <div className="hero-founders-wrap">
          <div className="founder-strip">
            {founders.map((founder) => (
              <FounderCard key={founder.slug} founder={founder} />
            ))}
          </div>

          <div className="floating-card">
            <p>Meet the Founders</p>
            <small>Click a photo to read more</small>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;