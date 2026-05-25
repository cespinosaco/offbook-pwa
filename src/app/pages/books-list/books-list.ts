import { Component, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { delay } from 'rxjs';

import { Book } from '../../models/book.interface';
import { BooksService } from '../../services/books';
import { BookCard } from '../../shared/book-card/book-card';
import { BookGrid } from '../../shared/book-grid/book-grid';

@Component({
  selector: 'app-books-list',
  imports: [MatButtonModule, BookCard, BookGrid],
  templateUrl: './books-list.html',
  styleUrl: './books-list.scss',
})
export class BooksList implements OnInit {
  books = signal<Book[]>([]);
  loading = signal<boolean>(true);
  viewMode = signal<'cards' | 'grid'>('cards');

  constructor(private booksService: BooksService) {}

  ngOnInit(): void {
    this.booksService
      .getBooks()
      .pipe(delay(600))
      .subscribe({
        next: (books) => {
          console.log('Books loaded:', books);
          this.books.set(books);
          this.loading.set(false);
        },
        error: (error) => {
          console.error('Error loading books:', error);
          this.loading.set(false);
        },
      });
  }

  showCards(): void {
    this.viewMode.set('cards');
  }

  showGrid(): void {
    this.viewMode.set('grid');
  }
}
