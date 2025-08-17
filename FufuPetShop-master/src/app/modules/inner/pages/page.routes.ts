import { Routes } from '@angular/router';
import { hasRoleGuard } from '../../../core/guards/has-role.guard';

export default [
  {
    path: '',
    loadComponent: () => import('./dashboard/dashboard'), // public
  },
  {
    path: 'orders',
    canActivate: [hasRoleGuard(['manager', 'admin'])],
    loadComponent: () => import('./orders/orders'), // sales
  },
  
  {
    path: 'admin',
    canActivate: [hasRoleGuard(['admin'])],
    loadComponent: () => import('./admin/admin'), // admin
  },
] as Routes;
