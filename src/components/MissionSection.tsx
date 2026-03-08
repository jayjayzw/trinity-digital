import { Heart, Users, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Community First",
    description:
      "We believe technology should bring people closer together. Every decision we make is shaped by human connection.",
  },
  {
    icon: Users,
    title: "Personal Touch",
    description:
      "As a team of three, we give every client focused attention, clear communication, and a more personal working relationship.",
  },
  {
    icon: Lightbulb,
    title: "Thoughtful Craft",
    description:
      "We build digital experiences that are practical, beautiful, and aligned with the heart of your organization.",
  },
];

const MissionSection = () => {
  return (
    <section id="mission" className="mission">
      <div className="container mission-grid">
        <div>
          <p className="section-tag light">Our Mission</p>
          <h2>Empowering the organizations that empower communities.</h2>
          <p className="mission-text">
            We believe the organizations that shape communities deserve digital
            tools that are beautiful, practical, and built with care.
          </p>
        </div>

        <div className="values-list">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div key={value.title} className="value-card">
                <div className="value-icon">
                  <Icon size={22} />
                </div>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;