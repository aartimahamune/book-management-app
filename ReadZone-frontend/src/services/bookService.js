import axios from "axios";

const API_URL = "http://localhost:8080/api/books";

export const addBook = async (book) => {
  try {
    const response = await axios.post(`${API_URL}/add`, book, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data || "Error adding book");
    } else {
      throw new Error("Network error");
    }
  }
};
