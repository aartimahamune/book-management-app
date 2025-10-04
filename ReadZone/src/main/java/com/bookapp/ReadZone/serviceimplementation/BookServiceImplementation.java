package com.bookapp.ReadZone.serviceimplementation;

import org.springframework.stereotype.Service;
import com.bookapp.ReadZone.entity.Book;
import com.bookapp.ReadZone.repository.BookRepository;
import com.bookapp.ReadZone.service.BookService;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookServiceImplementation implements BookService {

    private final BookRepository bookRepository;

    public BookServiceImplementation(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    @Override
    public Book addBook(Book book) {
        return bookRepository.save(book);
    }

    @Override
    public Book updateBook(Long id, Book book) {
        return bookRepository.findById(id).map(existingBook -> {
            existingBook.setTitle(book.getTitle());
            existingBook.setAuthor(book.getAuthor());
            existingBook.setGenre(book.getGenre());
            existingBook.setQuantity(book.getQuantity());
            existingBook.setPublishedYear(book.getPublishedYear());
            return bookRepository.save(existingBook);
        }).orElse(null);
    }

    @Override
    public String deleteBook(Long id) {
        bookRepository.deleteById(id);
        return "Book deleted successfully!";
    }

    @Override
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    @Override
    public Book getBookById(Long id) {
        return bookRepository.findById(id).orElse(null);
    }

    @Override
    public long getTotalBooks() {
        return bookRepository.count();
    }

    @Override
    public long getTotalAuthors() {
        return bookRepository.findAll().stream().map(Book::getAuthor).distinct().count();
    }

    @Override
    public long getTotalGenres() {
        return bookRepository.findAll().stream().map(Book::getGenre).distinct().count();
    }
}
