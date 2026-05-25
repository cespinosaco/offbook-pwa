import { Routes } from '@angular/router';
import { BookDetail } from './pages/book-detail/book-detail';
import { BooksList } from './pages/books-list/books-list';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'books',
    pathMatch: 'full',
  },
  {
    path: 'books',
    component: BooksList,
  },
  {
    path: 'books/:id',
    component: BookDetail,
  },
  {
    path: '**',
    redirectTo: 'books',
  },
];
