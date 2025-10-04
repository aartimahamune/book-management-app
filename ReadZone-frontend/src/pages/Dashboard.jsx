import { useEffect, useState } from "react";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const [totals, setTotals] = useState({
    totalBooks: 0,
    totalAuthors: 0,
    totalGenres: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/books/totals", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setTotals(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching totals:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="dashboard-loading">Loading...</p>;
  }

  return (
    <div className="dashboard-container">
      {/* Books Card */}
      <div className="dashboard-card books-card">
        <h2>Total Books</h2>
        <p>{totals.totalBooks}</p>
      </div>

      {/* Authors Card */}
      <div className="dashboard-card authors-card">
        <h2>Total Authors</h2>
        <p>{totals.totalAuthors}</p>
      </div>

      {/* Genres Card */}
      <div className="dashboard-card genres-card">
        <h2>Total Genres</h2>
        <p>{totals.totalGenres}</p>
      </div>
    </div>
  );
}
