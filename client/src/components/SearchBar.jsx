export default function SearchBar({ trades, filters, onChange }) {
  const set = (patch) => onChange({ ...filters, ...patch });

  return (
    <div className="search-bar">
      <input
        className="search-input"
        placeholder="Search by name, trade or job (e.g. “leaking pipe”)"
        value={filters.q}
        onChange={(e) => set({ q: e.target.value })}
        aria-label="Search artisans"
      />
      <input
        className="search-input"
        style={{ flex: "1 1 160px" }}
        placeholder="Area (e.g. Wuse, Kubwa)"
        value={filters.location}
        onChange={(e) => set({ location: e.target.value })}
        aria-label="Filter by area"
      />

      <div className="filter-row">
        <button
          type="button"
          className={`chip ${filters.trade === "" ? "active" : ""}`}
          onClick={() => set({ trade: "" })}
        >
          All trades
        </button>
        {trades.map((t) => (
          <button
            key={t}
            type="button"
            className={`chip ${filters.trade === t ? "active" : ""}`}
            onClick={() => set({ trade: filters.trade === t ? "" : t })}
          >
            {t}
          </button>
        ))}

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) => set({ verifiedOnly: e.target.checked })}
          />
          Verified only
        </label>
      </div>
    </div>
  );
}
