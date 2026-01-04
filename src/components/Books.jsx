import React, { useEffect, useState } from "react";
import API from "../services/api";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // Load all books
  useEffect(() => {
    API.get("/")
      .then(res => {
        setBooks(res.data);
        setError("");
      })
      .catch(err => setError("Error loading books"));
  }, []);

  // 🔍 Search handler
  const handleSearch = () => {
    API.get("/")
      .then(res => {
        const filtered = res.data.filter(book =>
          book.title.toLowerCase().includes(search.toLowerCase())
        );

        if (filtered.length === 0) {
          setBooks([]);
          setError("Book not found");
        } else {
          setBooks(filtered);
          setError("");
        }
      });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary mb-4">Library Books</h2>

      {/* 🔍 Search Box */}
      <div className="row mb-4">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search book by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <button className="btn btn-primary w-100" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>

      {/* ❌ Error Message */}
      {error && (
        <div className="alert alert-danger text-center">
          {error}
        </div>
      )}

      {/* 📚 Book List */}
      <div className="row">
        {books.map(book => (
          <div key={book._id} className="col-md-4">
            <div className="card mb-4 shadow-sm" style={{ border: "1px solid gray" }}>
              <div className="card-body">
                <h3 className="card-title">{book.title}</h3>
                <p><strong>Author:</strong> {book.author}</p>
                <p><strong>Category:</strong> {book.category}</p>
                <p><strong>Year:</strong> {book.publishedYear}</p>
                <p>
                  <strong>Copies:</strong>{" "}
                  <span className="badge bg-success">
                    {book.availableCopies}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Books;