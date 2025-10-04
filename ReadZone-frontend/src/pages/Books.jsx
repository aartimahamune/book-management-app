import React, { useEffect, useState } from "react";
import "../styles/Books.css";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ConfirmModal from "../components/ConfirmModal";

const API_URL = "http://localhost:8080/api/books";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Filters state
  const [selectedGenre, setSelectedGenre] = useState("All Genres");
  const [selectedAuthor, setSelectedAuthor] = useState("All Authors");

  // Fetch books
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/all`, { withCredentials: true });
      setBooks(response.data);
    } catch (err) {
      setError("Failed to fetch books");
      toast.error("Failed to fetch books", { position: "top-right", autoClose: 3000 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Delete book
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await axios.delete(`${API_URL}/delete/${deleteId}`, { withCredentials: true });
      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== deleteId));
      toast.success("Book deleted successfully!", { position: "top-right", autoClose: 2000 });
    } catch (err) {
      toast.error("Failed to delete book", { position: "top-right", autoClose: 3000 });
    } finally {
      setShowModal(false);
      setDeleteId(null);
    }
  };

  // Get unique genres and authors for filter dropdowns
  const genres = ["All Genres", ...Array.from(new Set(books.map((b) => b.genre)))];
  const authors = ["All Authors", ...Array.from(new Set(books.map((b) => b.author)))];

  // Filtered books based on selected genre and author
  const filteredBooks = books.filter((book) => {
    const genreMatch = selectedGenre === "All Genres" || book.genre === selectedGenre;
    const authorMatch = selectedAuthor === "All Authors" || book.author === selectedAuthor;
    return genreMatch && authorMatch;
  });

  return (
    <div className="books-container">
      <ToastContainer />
      <ConfirmModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmDelete}
        message="Are you sure you want to delete this book?"
      />

      {/* Filters + Add button */}
      <div className="filters-add">
        <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)}>
          {genres.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>

        <select value={selectedAuthor} onChange={(e) => setSelectedAuthor(e.target.value)}>
          {authors.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>

        <Link to="/add-book">
          <button>Add Book</button>
        </Link>
      </div>

      {/* Loading / Error */}
      {loading ? (
        <p style={{ color: "#fff" }}>Loading books...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : filteredBooks.length === 0 ? (
        <p style={{ color: "#fff" }}>No books found for the selected filters.</p>
      ) : (
        <table className="books-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Quantity</th>
              <th>Published Year</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.genre}</td>
                <td>{book.quantity}</td>
                <td>{book.publishedYear}</td>
                <td className="flex gap-2">
                  <Link to={`/edit-book/${book.id}`}>
                    <button className="action-btn action-edit">
                      <FaEdit />
                    </button>
                  </Link>

                  <button
                    className="action-btn action-delete"
                    onClick={() => handleDeleteClick(book.id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
