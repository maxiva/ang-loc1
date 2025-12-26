import { Routes } from '@angular/router';
import {Home} from './user/home/home';
import {Details} from './user/details/details';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home pagew',
  },
  {
    path: 'details/:id',
    component: Details,
    title: 'Home details',
  }
];
