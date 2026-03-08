import { Link, useParams } from "react-router-dom";
import portfolioChurch from "@/assets/portfolio-church.jpg";
import portfolioSchool from "@/assets/portfolio-school.jpg";
import portfolioShop from "@/assets/portfolio-shop.jpg";

const projects = [
  {
    slug: "church",
    title: "Grace Community Church",
    category: "Church Website",
    description:
      "This is a sample church website concept designed to help churches share sermons, events, ministry information, and online giving in a clean and welcoming way.",
    image: portfolioChurch,
    features: [
      "Homepage with welcome message",
      "Sermon archive",
      "Events calendar",
      "Online giving section",
      "Contact and prayer request page",
    ],
    audience:
      "Churches and ministries that want a modern online presence for their congregation and community.",
  },
  {
    slug: "school",
    title: "Bright Horizons Academy",
    category: "School Portal",
    description:
      "This is a sample school portal concept designed to support communication between schools, parents, teachers, and students.",
    image: portfolioSchool,
    features: [
      "Announcements page",
      "Parent and student resources",
      "Academic updates",
      "School calendar",
      "Contact information and notices",
    ],
    audience:
      "Schools and learning institutions that need an organized digital space for communication and engagement.",
  },
  {
    slug: "business",
    title: "The Corner Market",
    category: "Local Business",
    description:
      "This is a sample small business website concept created to help local businesses present their brand, products, and services online.",
    image: portfolioShop,
    features: [
      "Business homepage",
      "Product or service showcase",
      "About the business",
      "Contact and inquiry section",
      "Strong branding and simple navigation",
    ],
    audience:
      "Small businesses that want a professional website to build trust and attract more customers.",
  },
];

const PortfolioDetail = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="profile-page">
        <div className="container">
          <h1>Project not found</h1>
          <Link to="/" className="primary-btn">
            Back Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="profile-page">
      <div className="container">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <div className="profile-layout">
          <div className="profile-image-wrap">
            <img
              src={project.image}
              alt={project.title}
              className="profile-image"
            />
          </div>

          <div className="profile-content">
            <p className="profile-role">{project.category}</p>
            <h1>{project.title}</h1>

            <div className="profile-info-block">
              <h3>Overview</h3>
              <p>{project.description}</p>
            </div>

            <div className="profile-info-block">
              <h3>What This Website Would Include</h3>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="profile-info-block">
              <h3>Best For</h3>
              <p>{project.audience}</p>
            </div>

            <div className="profile-info-block">
              <h3>Note</h3>
              <p>
                This is a sample concept page to show the type of digital
                solution Trinity Digital can create for clients.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioDetail;