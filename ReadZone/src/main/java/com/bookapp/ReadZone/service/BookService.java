package com.bookapp.ReadZone.service;

import com.bookapp.ReadZone.entity.Book;
import java.util.List;

public interface BookService {
    Book addBook(Book book);
    Book updateBook(Long id, Book book);
    String deleteBook(Long id);
    List<Book> getAllBooks();
    Book getBookById(Long id);
    long getTotalBooks();
    long getTotalAuthors();
    long getTotalGenres();
}
