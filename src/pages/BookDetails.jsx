import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { addFavorite } from "../utils/favorites";
import { Link } from "react-router-dom";

<Link to="/">← Back to home</Link>

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`https://gutendex.com/books/${id}`)
      .then((res) => res.json())
      .then((data) => setBook(data));
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{book.title}</h1>

      <img src={book.formats["image/jpeg"]} style={{ maxWidth: "300px" }} />

      <p><b>Author:</b> {book.authors[0]?.name}</p>
      <p><b>Downloads:</b> {book.download_count}</p>

      <a href={book.formats["text/html"]} target="_blank">
        <button>Read Book</button>
      </a>

      <br /><br />

      <button onClick={() => addFavorite(book)}>
        Add to Favorites
      </button>
    </div>
  );
}