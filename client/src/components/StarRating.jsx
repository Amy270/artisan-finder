export default function StarRating({ rating = 0, reviewCount }) {
  const full = Math.round(rating);
  return (
    <span className="rating">
      <span className="stars" aria-hidden="true">
        {"★".repeat(full)}
        <span className="stars-empty">{"★".repeat(5 - full)}</span>
      </span>
      <span>
        {rating?.toFixed(1)}
        {typeof reviewCount === "number" ? ` (${reviewCount})` : ""}
      </span>
    </span>
  );
}
