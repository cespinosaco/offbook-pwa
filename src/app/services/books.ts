import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { Book, BooksApiResponse } from '../models/book.interface';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
  private readonly apiUrl =
    'https://openlibrary.org/search.json?q=underground+literature+OR+alternative+fiction+OR+independent+publishing&limit=20';

  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<BooksApiResponse>(this.apiUrl).pipe(map((response) => response.docs));
  }

  getBookByKey(key: string): Observable<Book | undefined> {
    return this.getBooks().pipe(map((books) => books.find((book) => book.key === key)));
  }

  getCoverUrl(coverId?: number): string {
    if (!coverId) {
      return 'https://placehold.co/300x450?text=No+cover';
    }

    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }
}
