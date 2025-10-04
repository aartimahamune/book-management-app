import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addBook } from "../services/bookService";
import "../styles/AddBooks.css";

// Import toast
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    quantity: "",
    publishedYear: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await addBook({
        ...book,
        quantity: parseInt(book.quantity),
        publishedYear: parseInt(book.publishedYear),
      });

      // Show success toast
      toast.success("Book added successfully!", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Reset form
      setBook({
        title: "",
        author: "",
        genre: "",
        quantity: "",
        publishedYear: "",
      });

      // Redirect after toast disappears
      setTimeout(() => navigate("/books"), 2000);
    } catch (err) {
      setError(err.message);
      toast.error(err.message, {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="addbook-container">
      <ToastContainer />
      <div className="addbook-card">
        <h2>Add New Book</h2>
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

          <button type="submit">Add Book</button>
        </form>
      </div>
    </div>
  );
}
