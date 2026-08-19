import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import VerifiedStamp from "../components/VerifiedStamp";
import { getBooking, getArtisan } from "../api";

export default function BookingConfirmation() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [artisan, setArtisan] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getBooking(id)
      .then((b) => {
        setBooking(b);
        return getArtisan(b.artisan_id);
      })
      .then(setArtisan)
      .catch(() => setError("We couldn't find that booking."));
  }, [id]);

  if (error) {
    return (
      <div className="container" style={{ paddingTop: 40 }}>
        <p className="error-text">{error}</p>
        <Link to="/" className="btn btn-ghost">← Back to search</Link>
      </div>
    );
  }

  if (!booking || !artisan) {
    return <div className="container" style={{ paddingTop: 40 }}>Loading ticket…</div>;
  }

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 80, maxWidth: 560 }}>
      <div className="ticket">
        {artisan.verified === 1 && <VerifiedStamp />}

        <p className="eyebrow">Booking confirmed</p>
        <h1 style={{ marginTop: 4 }}>Your job is on the board.</h1>
        <p>{artisan.name} will reach out on the number you gave to confirm the job.</p>

        <div className="ticket-code">{booking.ticket_code}</div>

        <dl className="ticket-row">
          <Row label="Artisan" value={`${artisan.name} — ${artisan.trade}`} />
          <Row label="Job" value={booking.job_description} />
          <Row
            label="Date"
            value={`${booking.preferred_date}${booking.preferred_time ? ` · ${booking.preferred_time}` : ""}`}
          />
          <Row label="Contact" value={`${booking.customer_name}, ${booking.customer_phone}`} />
          <Row label="Status" value={booking.status.toUpperCase()} />
        </dl>

        <Link to="/" className="btn btn-ghost" style={{ marginTop: 26 }}>
          ← Back to search
        </Link>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </>
  );
}
