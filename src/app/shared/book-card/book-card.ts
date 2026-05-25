import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

import { Book } from '../../models/book.interface';
import { BooksService } from '../../services/books';

@Component({
  selector: 'app-book-card',
  imports: [RouterLink, MatCardModule, MatButtonModule],
  templateUrl: './book-card.html',
  styleUrl: './book-card.scss',
})
export class BookCard {
  @Input({ required: true }) book!: Book;

  constructor(private booksService: BooksService) {}

  get coverUrl(): string {
    return this.booksService.getCoverUrl(this.book.cover_i);
  }

  get bookId(): string {
    return this.book.key.replace('/works/', '');
  }
}
