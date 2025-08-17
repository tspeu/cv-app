import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CurriculumService } from '../../services/curriculum.service';

@Component({
  selector: 'app-create-cv',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-8">
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900">Create New Curriculum</h1>
        <p class="mt-2 text-gray-600">Fill in the details to create your professional curriculum</p>
      </div>

      <form [formGroup]="cvForm" (ngSubmit)="onSubmit()" class="space-y-8">
        <!-- Personal Information -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="form-label">First Name *</label>
              <input type="text" formControlName="firstName" class="form-input" placeholder="Enter first name">
              <div *ngIf="cvForm.get('firstName')?.invalid && cvForm.get('firstName')?.touched" 
                   class="text-red-500 text-sm mt-1">
                First name is required
              </div>
            </div>
            <div>
              <label class="form-label">Last Name *</label>
              <input type="text" formControlName="lastName" class="form-input" placeholder="Enter last name">
              <div *ngIf="cvForm.get('lastName')?.invalid && cvForm.get('lastName')?.touched" 
                   class="text-red-500 text-sm mt-1">
                Last name is required
              </div>
            </div>
            <div>
              <label class="form-label">Email *</label>
              <input type="email" formControlName="email" class="form-input" placeholder="Enter email address">
              <div *ngIf="cvForm.get('email')?.invalid && cvForm.get('email')?.touched" 
                   class="text-red-500 text-sm mt-1">
                Valid email is required
              </div>
            </div>
            <div>
              <label class="form-label">Phone</label>
              <input type="tel" formControlName="phone" class="form-input" placeholder="Enter phone number">
            </div>
            <div class="md:col-span-2">
              <label class="form-label">Address</label>
              <input type="text" formControlName="address" class="form-input" placeholder="Enter full address">
            </div>
            <div class="md:col-span-2">
              <label class="form-label">Photo</label>
              <input type="file" (change)="onPhotoSelected($event)" accept="image/*" 
                     class="form-input file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100">
              <div *ngIf="photoPreview" class="mt-4">
                <img [src]="photoPreview" alt="Photo preview" class="w-24 h-24 object-cover rounded-full">
              </div>
            </div>
            <div class="md:col-span-2">
              <label class="form-label">Professional Summary</label>
              <textarea formControlName="summary" rows="4" class="form-input" 
                        placeholder="Write a brief professional summary..."></textarea>
            </div>
          </div>
        </div>

        <!-- Education -->
        <div class="card">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Education</h2>
            <button type="button" (click)="addEducation()" class="btn-primary">
              <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
              Add Education
            </button>
          </div>
          
          <div formArrayName="education" class="space-y-6">
            <div *ngFor="let edu of educationArray.controls; let i = index" 
                 [formGroupName]="i" class="border border-gray-200 rounded-lg p-4">
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-lg font-medium text-gray-800">Education {{i + 1}}</h3>
                <button type="button" (click)="removeEducation(i)" 
                        class="text-red-600 hover:text-red-700">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                </button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="form-label">Institution</label>
                  <input type="text" formControlName="institution" class="form-input" placeholder="University/School name">
                </div>
                <div>
                  <label class="form-label">Degree</label>
                  <input type="text" formControlName="degree" class="form-input" placeholder="Bachelor's, Master's, etc.">
                </div>
                <div>
                  <label class="form-label">Field of Study</label>
                  <input type="text" formControlName="fieldOfStudy" class="form-input" placeholder="Computer Science, etc.">
                </div>
                <div>
                  <label class="form-label">Start Date</label>
                  <input type="date" formControlName="startDate" class="form-input">
                </div>
                <div>
                  <label class="form-label">End Date</label>
                  <input type="date" formControlName="endDate" class="form-input">
                </div>
                <div class="md:col-span-2">
                  <label class="form-label">Description</label>
                  <textarea formControlName="description" rows="3" class="form-input" 
                            placeholder="Additional details about your education..."></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Work Experience -->
        <div class="card">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Work Experience</h2>
            <button type="button" (click)="addWorkExperience()" class="btn-primary">
              <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
              Add Experience
            </button>
          </div>
          
          <div formArrayName="workExperience" class="space-y-6">
            <div *ngFor="let work of workExperienceArray.controls; let i = index" 
                 [formGroupName]="i" class="border border-gray-200 rounded-lg p-4">
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-lg font-medium text-gray-800">Experience {{i + 1}}</h3>
                <button type="button" (click)="removeWorkExperience(i)" 
                        class="text-red-600 hover:text-red-700">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                </button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="form-label">Company</label>
                  <input type="text" formControlName="company" class="form-input" placeholder="Company name">
                </div>
                <div>
                  <label class="form-label">Position</label>
                  <input type="text" formControlName="position" class="form-input" placeholder="Job title">
                </div>
                <div>
                  <label class="form-label">Start Date</label>
                  <input type="date" formControlName="startDate" class="form-input">
                </div>
                <div>
                  <label class="form-label">End Date</label>
                  <input type="date" formControlName="endDate" class="form-input">
                </div>
                <div class="md:col-span-2">
                  <label class="form-label">Description</label>
                  <textarea formControlName="description" rows="4" class="form-input" 
                            placeholder="Describe your role and achievements..."></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Skills and Languages -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="card">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Skills</h2>
            <textarea formControlName="skills" rows="6" class="form-input" 
                      placeholder="Enter your skills separated by commas (e.g., JavaScript, Python, Project Management)"></textarea>
          </div>
          
          <div class="card">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Languages</h2>
            <textarea formControlName="languages" rows="6" class="form-input" 
                      placeholder="Enter languages separated by commas (e.g., English (Native), Spanish (Fluent))"></textarea>
          </div>
        </div>

        <!-- Submit Button -->
        <div class="flex justify-end space-x-4">
          <button type="button" (click)="goBack()" class="btn-secondary">Cancel</button>
          <button type="submit" [disabled]="cvForm.invalid" class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
            Create Curriculum
          </button>
        </div>
      </form>
    </div>
  `
})
export class CreateCvComponent implements OnInit {
  cvForm: FormGroup;
  photoPreview: string | null = null;

  constructor(
    private fb: FormBuilder,
    private curriculumService: CurriculumService,
    private router: Router
  ) {
    this.cvForm = this.createForm();
  }

  ngOnInit(): void {}

  private createForm(): FormGroup {
    return this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      address: [''],
      summary: [''],
      education: this.fb.array([]),
      workExperience: this.fb.array([]),
      skills: [''],
      languages: ['']
    });
  }

  get educationArray(): FormArray {
    return this.cvForm.get('education') as FormArray;
  }

  get workExperienceArray(): FormArray {
    return this.cvForm.get('workExperience') as FormArray;
  }

  addEducation(): void {
    const educationGroup = this.fb.group({
      id: [this.generateId()],
      institution: [''],
      degree: [''],
      fieldOfStudy: [''],
      startDate: [''],
      endDate: [''],
      description: ['']
    });
    this.educationArray.push(educationGroup);
  }

  removeEducation(index: number): void {
    this.educationArray.removeAt(index);
  }

  addWorkExperience(): void {
    const workGroup = this.fb.group({
      id: [this.generateId()],
      company: [''],
      position: [''],
      startDate: [''],
      endDate: [''],
      description: [''],
      responsibilities: [[]]
    });
    this.workExperienceArray.push(workGroup);
  }

  removeWorkExperience(index: number): void {
    this.workExperienceArray.removeAt(index);
  }

  onPhotoSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.photoPreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.cvForm.valid) {
      const formValue = this.cvForm.value;
      
      // Process skills and languages
      const skills = formValue.skills ? formValue.skills.split(',').map((s: string) => s.trim()).filter((s: string) => s) : [];
      const languages = formValue.languages ? formValue.languages.split(',').map((l: string) => l.trim()).filter((l: string) => l) : [];
      
      const curriculum = {
        ...formValue,
        photoUrl: this.photoPreview,
        skills,
        languages
      };

      this.curriculumService.addCurriculum(curriculum);
      this.router.navigate(['/dashboard']);
    }
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}