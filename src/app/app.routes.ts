import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  { 
    path: 'create', 
    loadComponent: () => import('./components/create-cv/create-cv.component').then(m => m.CreateCvComponent)
  },
  { 
    path: 'import', 
    loadComponent: () => import('./components/import-pdf/import-pdf.component').then(m => m.ImportPdfComponent)
  },
  { 
    path: 'view/:id', 
    loadComponent: () => import('./components/cv-viewer/cv-viewer.component').then(m => m.CvViewerComponent)
  }
];