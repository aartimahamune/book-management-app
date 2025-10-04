package com.bookapp.ReadZone.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.bookapp.ReadZone.entity.Book;
import com.bookapp.ReadZone.service.BookService;

import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @PostMapping("/add")
    public ResponseEntity<Book> addBook(@Valid @RequestBody Book book) {
        return ResponseEntity.ok(bookService.addBook(book));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Book> updateBook(@PathVariable Long id, @Valid @RequestBody Book book) {
        Book updatedBook = bookService.updateBook(id, book);
        if (updatedBook == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updatedBook);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteBook(@PathVariable Long id) {
        bookService.deleteBook(id);
        return "Book deleted successfully!";
    }

    @GetMapping("/all")
    public ResponseEntity<List<Book>> getAllBooks() {
        return ResponseEntity.ok(bookService.getAllBooks());
    }

    @GetMapping("/totals")
    public ResponseEntity<?> getTotals() {
        return ResponseEntity.ok(new Totals(
                bookService.getTotalBooks(),
                bookService.getTotalAuthors(),
                bookService.getTotalGenres()
        ));
    }

    static class Totals {
        public long totalBooks;
        public long totalAuthors;
        public long totalGenres;

        public Totals(long totalBooks, long totalAuthors, long totalGenres) {
            this.totalBooks = totalBooks;
            this.totalAuthors = totalAuthors;
            this.totalGenres = totalGenres;
        }
    }
}
