import { useState, useEffect } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/api/book/")
      .then((res) => {
        if (!res.ok) throw new Error("Server replied " + res.status);
        return res.json();
      })
      .then((data) => {
        setBooks(data.books);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load books. Is Django running?");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading books...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Ouidah Reads Library</h1>

      {books.length === 0 ? (
        <p>No books in the library yet.</p>
      ) : (
        books.map((book) => (
          <div key={book.id}>
            <h2>{book.title}</h2>
            <p>Author: {book.author}</p>
            <p>{book.available ? "Available" : "Currently on loan"}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
