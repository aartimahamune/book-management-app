import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "../styles/AddBooks.css";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "http://localhost:8080/api/books";

export default function EditBook() {
  const { id } = useParams(); // Get book ID from URL
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    quantity: "",
    publishedYear: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch book details
  const fetchBook = async () => {
    try {
      const response = await axios.get(`${API_URL}/all`, { withCredentials: true });
      const bookData = response.data.find((b) => b.id === parseInt(id));
      if (bookData) setBook(bookData);
      else setError("Book not found");
    } catch (err) {
      setError("Failed to fetch book");
      toast.error("Failed to fetch book", { position: "top-right", autoClose: 3000 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBook();
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.put(`${API_URL}/update/${id}`, {
        ...book,
        quantity: parseInt(book.quantity),
        publishedYear: parseInt(book.publishedYear),
      }, { withCredentials: true });

      toast.success("Book updated successfully!", { position: "top-right", autoClose: 2000 });

      setTimeout(() => navigate("/books"), 2000);
    } catch (err) {
      setError("Failed to update book");
      toast.error("Failed to update book", { position: "top-right", autoClose: 3000 });
    }
  };

  if (loading) return <p style={{ color: "#fff", marginLeft: "240px", padding: "70px 30px" }}>Loading...</p>;

  return (
    <div className="addbook-container">
      <ToastContainer />
      <div className="addbook-card">
        <h2>Edit Book</h2>
        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={book.title}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="author"
            placeholder="Author"
            value={book.author}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="genre"
            placeholder="Genre"
            value={book.genre}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={book.quantity}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="publishedYear"
            placeholder="Published Year"
            value={book.publishedYear}
            onChange={handleChange}
            required
          />

          <button type="submit">Update Book</button>
        </form>
      </div>
    </div>
  );
}
