import { Component, Input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';

import { Book } from '../../models/book.interface';

@Component({
  selector: 'app-book-grid',
  imports: [RouterLink, MatTableModule],
  templateUrl: './book-grid.html',
  styleUrl: './book-grid.scss',
})
export class BookGrid {
  @Input({ required: true }) books: Book[] = [];

  displayedColumns: string[] = ['title', 'author', 'year', 'editions'];

  getBookId(book: Book): string {
    return book.key.replace('/works/', '');
  }

  getAuthor(book: Book): string {
    return book.author_name?.[0] ?? 'Autor desconegut';
  }
}
