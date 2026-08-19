import { Link } from "react-router-dom";
import StarRating from "./StarRating";
import VerifiedStamp from "./VerifiedStamp";

export default function ArtisanCard({ artisan }) {
  return (
    <Link to={`/artisan/${artisan.id}`} className="card">
      {artisan.verified === 1 && <VerifiedStamp />}

      <div className="card-header">
        <div className="avatar" aria-hidden="true">
          {artisan.initials}
        </div>
        <div>
          <h3>{artisan.name}</h3>
          <div className="card-trade">
            {artisan.trade} · {artisan.location}
          </div>
        </div>
      </div>

      <p className="card-bio">{artisan.bio}</p>

      <div className="card-footer">
        <StarRating rating={artisan.rating} reviewCount={artisan.review_count} />
        <span className="price">{artisan.price_range}</span>
      </div>
    </Link>
  );
}
