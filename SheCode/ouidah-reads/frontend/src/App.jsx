import { useState, useEffect } from "react";

const MEMBER_ID = 1;

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [refresh, setRefresh] = useState(0);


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
  }, [refresh]);

  function bookBorrow(bookId) {
    fetch("http://localhost:8000/api/book/borrow/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({  member_id: MEMBER_ID,book_id: bookId  }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message || data.error);
        setRefresh(refresh + 1);
      })
    }
  if (loading) return <p>Loading books...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Ouidah Reads Library</h1>

      {message && <p>{message}</p>}

      {books.length === 0 ? (
        <p>No books in the library yet.</p>
      ) : (
        books.map((book) => (
          <div key={book.id}>
            <h2>{book.title}</h2>

            <p>Author: {book.author}</p>

            {book.available === false ? (
              <p>Currently on loan</p>
            ) : (
              <>
                <p>Available</p>
                <button onClick={() => bookBorrow(book.id)}>Borrow Book</button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}
export default App;
