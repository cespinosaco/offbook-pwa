import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Book } from '../../models/book.interface';
import { BooksService } from '../../services/books';

import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-book-detail',
  imports: [MatButtonModule, MatExpansionModule],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.scss',
})
export class BookDetail implements OnInit {
  book = signal<Book | null>(null);

  showDetails = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private booksService: BooksService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      return;
    }

    this.booksService.getBookByKey('/works/' + id).subscribe({
      next: (book) => {
        this.book.set(book ?? null);
      },
      error: () => {
        this.book.set(null);
      },
    });
  }

  back(): void {
    this.router.navigateByUrl('/books');
  }

  toggleDetails(): void {
    this.showDetails.update((value) => !value);
  }

  get coverUrl(): string {
    return this.booksService.getCoverUrl(this.book()?.cover_i);
  }
}
