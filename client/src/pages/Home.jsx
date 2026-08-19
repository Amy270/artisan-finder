import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ArtisanCard from "../components/ArtisanCard";
import { searchArtisans, getTrades } from "../api";

const EMPTY_FILTERS = { q: "", trade: "", location: "", verifiedOnly: false };

export default function Home() {
  const [trades, setTrades] = useState([]);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTrades().then(setTrades).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");
    const handle = setTimeout(() => {
      searchArtisans(filters)
        .then(setResults)
        .catch(() => setError("Could not load artisans. Is the server running?"))
        .finally(() => setLoading(false));
    }, 200);
    return () => clearTimeout(handle);
  }, [filters]);

  return (
  <>
    <section className="hero">
      <div className="container">
        <p className="eyebrow">📍 ABUJA & ENVIRONS</p>

        <h1>Find a trusted artisan near you.</h1>

        <p>
          Discover reliable local professionals for your home and business needs.
          Browse skilled artisans by trade, location, and ratings.
        </p>
      </div>
    </section>

    <div className="container" style={{ paddingBottom: 60 }}>
      <SearchBar
        trades={trades}
        filters={filters}
        onChange={setFilters}
      />

      <h2 style={{ marginTop: 28 }}>
        {loading
          ? "Searching…"
          : `${results.length} artisan${results.length === 1 ? "" : "s"} found`}
      </h2>

      {error && <p className="error-text">{error}</p>}

      {!loading && !error && results.length === 0 && (
        <p>
          No artisans match that search yet. Try a different trade or area.
        </p>
      )}

      <div className="grid">
        {results.map((a) => (
          <ArtisanCard key={a.id} artisan={a} />
        ))}
      </div>
    </div>
  </>
);
}
