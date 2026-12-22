import { useState, useEffect } from "react";

// const MEMBER_ID = 1;

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [loans, setLoans] = useState([]);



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
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({  book_id: bookId  }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message || data.error);
        setRefresh(refresh + 1);
      })
    }

  function handleLogin(e) {
    e.preventDefault();
    fetch("http://localhost:8000/api/login/", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.username) {
          setUser(data);
        }
        setMessage(data.message || data.error);
    });
  }

  useEffect(() => {
    if (user && user.is_staff) {
      fetch("http://localhost:8000/api/loans/", { credentials: "include"})
        .then((res) => res.json())
        .then((data) => setLoans(data.loans || []))
    }
  }, [user, refresh]);

  if (loading) return <p>Loading books...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Ouidah Reads Library</h1>

      {message && <p>{message}</p>}

      {user ? (
        <p>Logged in as {user.username}</p>
      ) : (
        <form onSubmit={handleLogin}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Log in</button>
        </form>
      )}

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
      {user && user.is_staff && (
        <div>
          <h2>Borrowed Books</h2>

          {loans.length === 0 ? (
            <p>No borrowed books yet.</p>
          ) : (
            loans.map((loan) => (
              <p key={loan.id}>
                {loan.member__name} - {loan.book__title}
              </p>
            ))
          )}
        </div>
      )}
    </div>
  );
}
export default App;
