import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';

export const routes: Routes = [

  // Home Page
  {
    path: '',
    component: HomeComponent
  },

  // Authentication
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(m => m.Login)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register')
        .then(m => m.Register)
  },

  // Donor
  {
    path: 'donor',
    loadComponent: () =>
      import('./features/donor/dashboard/dashboard')
        .then(m => m.Dashboard)
  },

  {
    path: 'donor/donate-food',
    loadComponent: () =>
      import('./features/donor/donate-food/donate-food')
        .then(m => m.DonateFood)
  },

  {
    path: 'donor/my-donations',
    loadComponent: () =>
      import('./features/donor/my-donations/my-donations')
        .then(m => m.MyDonations)
  },

  // NGO
  {
    path: 'ngo',
    loadComponent: () =>
      import('./features/ngo/dashboard/dashboard')
        .then(m => m.NgoDashboard)
  },

  {
    path: 'ngo/available',
    loadComponent: () =>
      import('./features/ngo/available-donations/available-donations')
        .then(m => m.AvailableDonations)
  },

  {
    path: 'ngo/reservations',
    loadComponent: () =>
      import('./features/ngo/reservations/reservations')
        .then(m => m.ReservedDonations)
  },

  // Volunteer
  {
    path: 'volunteer',
    loadComponent: () =>
      import('./features/volunteer/dashboard/dashboard')
        .then(m => m.VolunteerDashboard)
  },

  {
    path: 'volunteer/pending',
    loadComponent: () =>
      import('./features/volunteer/pending-donations/pending-donations')
        .then(m => m.PendingDonations)
  },

  {
    path: 'volunteer/history',
    loadComponent: () =>
      import('./features/volunteer/history/history')
        .then(m => m.VolunteerHistory)
  },

  // Aqua
  {
    path: 'aqua',
    loadComponent: () =>
      import('./features/aqua/dashboard/dashboard')
        .then(m => m.AquaDashboard)
  },

  {
    path: 'aqua/history',
    loadComponent: () =>
      import('./features/aqua/history/history')
        .then(m => m.AquaHistory)
  },

  // Compost
  {
    path: 'compost',
    loadComponent: () =>
      import('./features/compost/dashboard/dashboard')
        .then(m => m.CompostDashboard)
  },

  {
    path: 'compost/history',
    loadComponent: () =>
      import('./features/compost/history/history')
        .then(m => m.CompostHistory)
  },

  // Admin
  {
    path: 'admin',
    loadComponent: () =>
  import('./features/admin/dashboard/dashboard')
    .then(m => m.AdminDashboard)
  },
  {
  path:'admin/users',
  loadComponent:()=>import('./features/admin/users/users')
  .then(m=>m.AdminUsers)
},

{
  path:'admin/ngos',
  loadComponent:()=>import('./features/admin/ngos/ngos')
  .then(m=>m.AdminNgos)
},

{
  path:'admin/donations',
  loadComponent:()=>import('./features/admin/donation/donation')
  .then(m=>m.AdminDonations)
},
  // Fallback
  {
    path: '**',
    redirectTo: ''
  }

];