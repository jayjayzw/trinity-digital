import { Link } from "react-router-dom";
import type { Founder } from "@/data/founders";

type FounderCardProps = {
  founder: Founder;
};

const FounderCard = ({ founder }: FounderCardProps) => {
  return (
    <Link to={`/founders/${founder.slug}`} className="founder-card">
      <img
        src={founder.image}
        alt={founder.name}
        className="founder-card-image"
      />
      <div className="founder-card-overlay">
        <h3>{founder.name}</h3>
        <p>{founder.shortRole}</p>
      </div>
    </Link>
  );
};

export default FounderCard;