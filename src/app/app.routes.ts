import {Routes} from '@angular/router';
import {Home} from './user/home/home';
import {Details} from './user/details/details';
import {formGuard} from './form-guard';
import {ManageUsers} from './admin/manage-users/manage-users';
import {authGuard} from './auth-guard';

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
    canDeactivate: [formGuard]
  },
  {
    path: 'admin/manage-users',
    component: ManageUsers,
    title: 'Manage Users',
    canActivate: [authGuard],
  }
];
