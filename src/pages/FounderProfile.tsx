import { Link, useParams } from "react-router-dom";
import { founders } from "@/data/founders";

const FounderProfile = () => {
  const { slug } = useParams();
  const founder = founders.find((person) => person.slug === slug);

  if (!founder) {
    return (
      <div className="profile-page">
        <div className="container profile-layout">
          <div>
            <h1>Founder not found</h1>
            <Link to="/" className="primary-btn">
              Back Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className={`profile-page ${founder.theme}`}>
      <div className="container">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <div className="profile-layout">
          <div className="profile-image-wrap">
            <img
              src={founder.image}
              alt={founder.name}
              className="profile-image"
            />
          </div>

          <div className="profile-content">
            <p className="profile-role">{founder.shortRole}</p>
            <h1>{founder.name}</h1>

            <div className="profile-info-block">
              <h3>About</h3>
              <p>{founder.bio}</p>
            </div>

            <div className="profile-info-block">
              <h3>Based In</h3>
              <p>{founder.location}</p>
            </div>

            <div className="profile-info-block">
              <h3>Enjoys</h3>
              <p>{founder.hobbies}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderProfile;