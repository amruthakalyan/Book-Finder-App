import { useState } from "react";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchBooks = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setBooks(data.docs.slice(0, 16)); // take first 16 results
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">📚 Book Finder</h1>

      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a book title..."
          className="search-input"
        />
        <button onClick={searchBooks} className="search-button">
          Search
        </button>
      </div>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}

      <div className="book-grid">
        {books.map((book, idx) => (
          <div key={idx} className="book-card">
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
                className="book-cover"
              />
            ) : (
              <div className="book-cover placeholder">No Cover</div>
            )}
            <h2 className="book-title">{book.title}</h2>
            <p className="book-author">Author: 
               {book.author_name ? book.author_name[0] : "Unknown Author"}
            </p>
            <p className="book-year">Publish year: {book.first_publish_year || "N/A"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
