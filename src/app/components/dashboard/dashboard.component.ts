import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CurriculumService } from '../../services/curriculum.service';
import { Curriculum } from '../../models/curriculum.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div class="flex space-x-4">
          <a routerLink="/create" class="btn-primary">
            <svg class="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            Create New CV
          </a>
          <a routerLink="/import" class="btn-secondary">
            <svg class="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
            </svg>
            Import PDF
          </a>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" *ngIf="curriculums$ | async as curriculums">
        <div *ngFor="let cv of curriculums" class="card hover:shadow-md transition-shadow duration-200">
          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0">
              <div class="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                <img *ngIf="cv.photoUrl" [src]="cv.photoUrl" [alt]="cv.firstName + ' ' + cv.lastName" 
                     class="w-full h-full object-cover">
                <svg *ngIf="!cv.photoUrl" class="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
                </svg>
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="text-lg font-semibold text-gray-900 truncate">
                {{cv.firstName}} {{cv.lastName}}
              </h3>
              <p class="text-sm text-gray-500 truncate">{{cv.email}}</p>
              <p class="text-sm text-gray-600 mt-1 line-clamp-2">{{cv.summary}}</p>
              <div class="mt-3 flex justify-between items-center">
                <span class="text-xs text-gray-400">
                  Updated {{cv.updatedAt | date:'short'}}
                </span>
                <a [routerLink]="['/view', cv.id]" class="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  View Details
                </a>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="curriculums.length === 0" class="col-span-full text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">No curricula</h3>
          <p class="mt-1 text-sm text-gray-500">Get started by creating a new curriculum or importing a PDF.</p>
          <div class="mt-6 flex justify-center space-x-4">
            <a routerLink="/create" class="btn-primary">Create New CV</a>
            <a routerLink="/import" class="btn-secondary">Import PDF</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  curriculums$: Observable<Curriculum[]>;

  constructor(private curriculumService: CurriculumService) {
    this.curriculums$ = this.curriculumService.getCurriculums();
  }

  ngOnInit(): void {}
}