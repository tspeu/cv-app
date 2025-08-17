import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CurriculumService } from '../../services/curriculum.service';
import { Curriculum } from '../../models/curriculum.model';

@Component({
  selector: 'app-cv-viewer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="curriculum" class="max-w-4xl mx-auto space-y-8">
      <!-- Header -->
      <div class="flex justify-between items-start">
        <button (click)="goBack()" class="btn-secondary">
          <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Back to Dashboard
        </button>
        <div class="flex space-x-2">
          <button class="btn-secondary">Edit</button>
          <button (click)="deleteCurriculum()" class="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
            Delete
          </button>
        </div>
      </div>

      <!-- Personal Information -->
      <div class="card">
        <div class="flex items-start space-x-6">
          <div class="flex-shrink-0">
            <div class="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
              <img *ngIf="curriculum.photoUrl" [src]="curriculum.photoUrl" 
                   [alt]="curriculum.firstName + ' ' + curriculum.lastName" 
                   class="w-full h-full object-cover">
              <svg *ngIf="!curriculum.photoUrl" class="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
              </svg>
            </div>
          </div>
          <div class="flex-1">
            <h1 class="text-3xl font-bold text-gray-900">{{curriculum.firstName}} {{curriculum.lastName}}</h1>
            <div class="mt-4 space-y-2">
              <div *ngIf="curriculum.email" class="flex items-center text-gray-600">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                {{curriculum.email}}
              </div>
              <div *ngIf="curriculum.phone" class="flex items-center text-gray-600">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                {{curriculum.phone}}
              </div>
              <div *ngIf="curriculum.address" class="flex items-center text-gray-600">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                {{curriculum.address}}
              </div>
            </div>
          </div>
        </div>
        
        <div *ngIf="curriculum.summary" class="mt-6 pt-6 border-t border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900 mb-3">Professional Summary</h2>
          <p class="text-gray-700 leading-relaxed">{{curriculum.summary}}</p>
        </div>
      </div>

      <!-- Education -->
      <div *ngIf="curriculum.education.length > 0" class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">Education</h2>
        <div class="space-y-6">
          <div *ngFor="let edu of curriculum.education" class="border-l-4 border-primary-500 pl-4">
            <h3 class="text-lg font-medium text-gray-900">{{edu.degree}} in {{edu.fieldOfStudy}}</h3>
            <p class="text-primary-600 font-medium">{{edu.institution}}</p>
            <p class="text-sm text-gray-500 mt-1">{{edu.startDate}} - {{edu.endDate}}</p>
            <p *ngIf="edu.description" class="text-gray-700 mt-2">{{edu.description}}</p>
          </div>
        </div>
      </div>

      <!-- Work Experience -->
      <div *ngIf="curriculum.workExperience.length > 0" class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">Work Experience</h2>
        <div class="space-y-6">
          <div *ngFor="let work of curriculum.workExperience" class="border-l-4 border-primary-500 pl-4">
            <h3 class="text-lg font-medium text-gray-900">{{work.position}}</h3>
            <p class="text-primary-600 font-medium">{{work.company}}</p>
            <p class="text-sm text-gray-500 mt-1">{{work.startDate}} - {{work.endDate}}</p>
            <p *ngIf="work.description" class="text-gray-700 mt-2">{{work.description}}</p>
            <ul *ngIf="work.responsibilities.length > 0" class="list-disc list-inside text-gray-700 mt-2 space-y-1">
              <li *ngFor="let responsibility of work.responsibilities">{{responsibility}}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Skills and Languages -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div *ngIf="curriculum.skills.length > 0" class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">Skills</h2>
          <div class="flex flex-wrap gap-2">
            <span *ngFor="let skill of curriculum.skills" 
                  class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
              {{skill}}
            </span>
          </div>
        </div>
        
        <div *ngIf="curriculum.languages.length > 0" class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">Languages</h2>
          <div class="space-y-2">
            <div *ngFor="let language of curriculum.languages" 
                 class="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
              <span class="text-gray-900">{{language}}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Metadata -->
      <div class="card bg-gray-50">
        <div class="text-sm text-gray-500 space-y-1">
          <p>Created: {{curriculum.createdAt | date:'medium'}}</p>
          <p>Last Updated: {{curriculum.updatedAt | date:'medium'}}</p>
        </div>
      </div>
    </div>

    <div *ngIf="!curriculum" class="text-center py-12">
      <p class="text-gray-500">Curriculum not found.</p>
      <button (click)="goBack()" class="btn-primary mt-4">Back to Dashboard</button>
    </div>
  `
})
export class CvViewerComponent implements OnInit {
  curriculum: Curriculum | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private curriculumService: CurriculumService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.curriculumService.getCurriculumById(id).subscribe(
        curriculum => this.curriculum = curriculum || null
      );
    }
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  deleteCurriculum(): void {
    if (this.curriculum && confirm('Are you sure you want to delete this curriculum?')) {
      this.curriculumService.deleteCurriculum(this.curriculum.id);
      this.router.navigate(['/dashboard']);
    }
  }
}