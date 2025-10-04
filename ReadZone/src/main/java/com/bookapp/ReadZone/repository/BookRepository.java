package com.bookapp.ReadZone.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.bookapp.ReadZone.entity.Book;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
}
