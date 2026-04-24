import { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "../utils/favorites";

export default function Favorites() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setBooks(getFavorites());
  }, []);

  return (
    <div>
      <h1 style={{ padding: "20px" }}>Favorites</h1>

      <div className="grid">
        {books.map((book) => (
          <div className="card" key={book.id}>
            <img src={book.formats["image/jpeg"]} />
            <h3>{book.title}</h3>

            <button
              onClick={() => {
                removeFavorite(book.id);
                setBooks(getFavorites());
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}