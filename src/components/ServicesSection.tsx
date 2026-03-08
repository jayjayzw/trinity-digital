const services = [
  {
    title: "Website Design",
    description:
      "Responsive and modern websites designed to reflect your organization and serve your audience well.",
  },
  {
    title: "Mobile Apps",
    description:
      "Simple and useful mobile apps that help communities stay connected and informed.",
  },
  {
    title: "Digital Platforms",
    description:
      "Custom portals and online systems for schools, churches, and businesses with practical day-to-day needs.",
  },
  {
    title: "Support & Growth",
    description:
      "Ongoing updates, maintenance, and digital support as your organization grows.",
  },
];

const ServicesSection = () => {
  return (
    <section className="services-section">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Services</p>
          <h2>What We Build</h2>
          <p className="section-subtext">
            We create thoughtful digital tools that are practical, modern, and
            built for real people.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.title} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;