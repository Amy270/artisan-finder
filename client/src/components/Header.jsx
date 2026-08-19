import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="navbar">
      <div className="container header-inner">
        <Link to="/" className="logo">
          ArtisanFinder
        </Link>
      </div>
    </header>
  );
}