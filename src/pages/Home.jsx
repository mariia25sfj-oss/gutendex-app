import { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [loading, setLoading] = useState(true);

  const { topic } = useParams();
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("search");

  useEffect(() => {
    let url = "https://gutendex.com/books";

    // ✅ ПРАВИЛЬНО СОБИРАЕМ URL
    const params = [];

    if (topic) params.push(`topic=${topic}`);
    if (query) params.push(`search=${query}`);

    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }

    setLoading(true);

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setBooks(data.results);
        setNextPage(data.next);
        setPrevPage(data.previous);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [topic, query]);

  if (loading) return <p style={{ padding: "20px" }}>Loading...</p>;

  return (
    <div>
      <div className="grid">
        {books.map((book) => (
          <Link to={`/book/${book.id}`} key={book.id}>
            <div className="card">
              <img src={book.formats["image/jpeg"]} alt={book.title} />
              <h3>{book.title}</h3>
            </div>
          </Link>
        ))}
      </div>

      <div className="pagination">
        {prevPage && (
          <button
            onClick={() => {
              setLoading(true);
              fetch(prevPage)
                .then((res) => res.json())
                .then((data) => {
                  setBooks(data.results);
                  setNextPage(data.next);
                  setPrevPage(data.previous);
                  setLoading(false);
                });
            }}
          >
            ← Prev
          </button>
        )}

        {nextPage && (
          <button
            onClick={() => {
              setLoading(true);
              fetch(nextPage)
                .then((res) => res.json())
                .then((data) => {
                  setBooks(data.results);
                  setNextPage(data.next);
                  setPrevPage(data.previous);
                  setLoading(false);
                });
            }}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}