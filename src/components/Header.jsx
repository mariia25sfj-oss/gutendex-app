import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/?search=${query}`);
  };

  return (
    <header>
      <h2>📚 Gutendex</h2>

      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 Search books..."
        />
      </form>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/category/fiction">Fiction</Link>
        <Link to="/category/mystery">Mystery</Link>
        <Link to="/category/fantasy">Fantasy</Link>
        <Link to="/favorites">Favorites</Link>
      </nav>
    </header>
  );
}