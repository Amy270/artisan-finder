import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import StarRating from "../components/StarRating";
import VerifiedStamp from "../components/VerifiedStamp";
import { getArtisan } from "../api";

export default function ArtisanProfile() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getArtisan(id)
      .then(setArtisan)
      .catch(() => setError("Artisan not found."));
  }, [id]);

  if (error) {
    return (
      <div className="container" style={{ paddingTop: 40 }}>
        <p className="error-text">{error}</p>
        <Link to="/" className="btn btn-ghost">← Back to search</Link>
      </div>
    );
  }

  if (!artisan) {
    return <div className="container" style={{ paddingTop: 40 }}>Loading profile…</div>;
  }

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <Link to="/" className="eyebrow">
        ← Back to search
      </Link>

      <div className="card" style={{ marginTop: 18, maxWidth: 640 }}>
        {artisan.verified === 1 && <VerifiedStamp />}

        <div className="card-header">
          <div className="avatar" aria-hidden="true" style={{ width: 70, height: 70, fontSize: "1.4rem" }}>
            {artisan.initials}
          </div>
          <div>
            <h1 style={{ marginBottom: 4 }}>{artisan.name}</h1>
            <div className="card-trade">
              {artisan.trade} · {artisan.location}
            </div>
            <div style={{ marginTop: 8 }}>
              <StarRating rating={artisan.rating} reviewCount={artisan.review_count} />
            </div>
          </div>
        </div>

        <p className="card-bio" style={{ marginTop: 20, maxWidth: 480 }}>
          {artisan.bio}
        </p>

        <div
          style={{
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
            marginTop: 20,
            paddingTop: 20,
            borderTop: "1px solid var(--line)",
          }}
        >
          <Stat label="Experience" value={`${artisan.years_experience} yrs`} />
          <Stat label="Typical job cost" value={artisan.price_range} />
          <Stat label="Contact" value={artisan.phone} />
        </div>

        <Link to={`/artisan/${artisan.id}/book`} className="btn btn-primary" style={{ marginTop: 24 }}>
          Book this artisan →
        </Link>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="eyebrow" style={{ marginBottom: 4 }}>
        {label}
      </div>
      <div>{value}</div>
    </div>
  );
}
