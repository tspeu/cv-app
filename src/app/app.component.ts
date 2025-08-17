import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50">
      <nav class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-bold text-gray-900">Curriculum Manager</h1>
            </div>
            <div class="flex items-center space-x-8">
              <a routerLink="/dashboard" 
                 routerLinkActive="text-primary-600 border-primary-600"
                 class="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium border-b-2 border-transparent transition-colors">
                Dashboard
              </a>
              <a routerLink="/create" 
                 routerLinkActive="text-primary-600 border-primary-600"
                 class="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium border-b-2 border-transparent transition-colors">
                Create CV
              </a>
              <a routerLink="/import" 
                 routerLinkActive="text-primary-600 border-primary-600"
                 class="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium border-b-2 border-transparent transition-colors">
                Import PDF
              </a>
            </div>
          </div>
        </div>
      </nav>
      
      <main class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {
  title = 'curriculum-manager';
}