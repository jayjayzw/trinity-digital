import { Link } from "react-router-dom";
import { Church, GraduationCap, Store } from "lucide-react";
import portfolioChurch from "@/assets/portfolio-church.jpg";
import portfolioSchool from "@/assets/portfolio-school.jpg";
import portfolioShop from "@/assets/portfolio-shop.jpg";

const projects = [
  {
    slug: "church",
    title: "Grace Community Church",
    category: "Church Website",
    description:
      "A welcoming digital home for a growing congregation, featuring sermon archives, event calendars, and online giving.",
    image: portfolioChurch,
    icon: Church,
  },
  {
    slug: "school",
    title: "Bright Horizons Academy",
    category: "School Portal",
    description:
      "An intuitive parent-teacher portal with grade tracking, announcements, and helpful resources for students and families.",
    image: portfolioSchool,
    icon: GraduationCap,
  },
  {
    slug: "business",
    title: "The Corner Market",
    category: "Local Business",
    description:
      "A modern online presence for a neighborhood shop, helping increase visibility, foot traffic, and customer trust.",
    image: portfolioShop,
    icon: Store,
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Portfolio</p>
          <h2>Work That Matters</h2>
          <p className="section-subtext">
            Every project is designed to support real people, real organizations,
            and real community impact.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <Link
                to={`/portfolio/${project.slug}`}
                key={project.title}
                className="portfolio-card"
              >
                <div className="portfolio-image-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="portfolio-image"
                  />
                  <div className="portfolio-icon">
                    <Icon size={18} />
                  </div>
                </div>

                <div className="portfolio-content">
                  <p className="portfolio-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;