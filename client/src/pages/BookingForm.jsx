import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getArtisan, createBooking } from "../api";

const initialForm = {
  customer_name: "",
  customer_phone: "",
  job_description: "",
  preferred_date: "",
  preferred_time: "",
};

export default function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artisan, setArtisan] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getArtisan(id).then(setArtisan).catch(() => setError("Artisan not found."));
  }, [id]);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.customer_name || !form.customer_phone || !form.job_description || !form.preferred_date) {
      setError("Please fill in every field marked required.");
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createBooking({ artisan_id: Number(id), ...form });
      navigate(`/booking/${booking.id}`);
    } catch (err) {
      setError(err.message || "Could not create booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (error && !artisan) {
    return (
      <div className="container" style={{ paddingTop: 40 }}>
        <p className="error-text">{error}</p>
        <Link to="/" className="btn btn-ghost">← Back to search</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 60, maxWidth: 620 }}>
      <Link to={`/artisan/${id}`} className="eyebrow">
        ← Back to profile
      </Link>

      <div className="ticket" style={{ marginTop: 18 }}>
        <p className="eyebrow">Job request ticket</p>
        <h1 style={{ marginTop: 4 }}>{artisan ? `Book ${artisan.name}` : "Loading…"}</h1>
        {artisan && (
          <p className="card-trade">
            {artisan.trade} · {artisan.location}
          </p>
        )}

        <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
          <div className="field">
            <label htmlFor="customer_name">Your name *</label>
            <input
              id="customer_name"
              className="input"
              value={form.customer_name}
              onChange={(e) => set({ customer_name: e.target.value })}
              placeholder="e.g. Amaka Bello"
            />
          </div>

          <div className="field">
            <label htmlFor="customer_phone">Phone number *</label>
            <input
              id="customer_phone"
              className="input"
              value={form.customer_phone}
              onChange={(e) => set({ customer_phone: e.target.value })}
              placeholder="e.g. 0803 000 0000"
            />
          </div>

          <div className="field">
            <label htmlFor="job_description">Describe the job *</label>
            <textarea
              id="job_description"
              className="input"
              value={form.job_description}
              onChange={(e) => set({ job_description: e.target.value })}
              placeholder="What needs to be done? Include any details that would help the artisan prepare."
            />
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            <div className="field" style={{ flex: 1 }}>
              <label htmlFor="preferred_date">Preferred date *</label>
              <input
                id="preferred_date"
                type="date"
                className="input"
                value={form.preferred_date}
                onChange={(e) => set({ preferred_date: e.target.value })}
              />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label htmlFor="preferred_time">Preferred time</label>
              <input
                id="preferred_time"
                className="input"
                value={form.preferred_time}
                onChange={(e) => set({ preferred_time: e.target.value })}
                placeholder="e.g. Morning"
              />
            </div>
          </div>

          {error && <p className="error-text">{error}</p>}

          <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
            {submitting ? "Submitting…" : "Submit job request"}
          </button>
        </form>
      </div>
    </div>
  );
}
