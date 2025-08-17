import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { PdfService } from '../../services/pdf.service';
import { CurriculumService } from '../../services/curriculum.service';

@Component({
  selector: 'app-import-pdf',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-8">
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900">Import PDF Curriculum</h1>
        <p class="mt-2 text-gray-600">Upload a PDF file to extract curriculum information</p>
      </div>

      <div class="card">
        <div class="space-y-6">
          <!-- File Upload -->
          <div class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
            </svg>
            <div class="mt-4">
              <label for="pdf-upload" class="cursor-pointer">
                <span class="mt-2 block text-sm font-medium text-gray-900">
                  Click to upload or drag and drop
                </span>
                <span class="mt-1 block text-sm text-gray-500">PDF files only</span>
              </label>
              <input id="pdf-upload" type="file" accept=".pdf" (change)="onFileSelected($event)" class="hidden">
            </div>
          </div>

          <!-- Selected File Info -->
          <div *ngIf="selectedFile" class="bg-gray-50 rounded-lg p-4">
            <div class="flex items-center space-x-3">
              <svg class="h-8 w-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"></path>
              </svg>
              <div>
                <p class="text-sm font-medium text-gray-900">{{selectedFile.name}}</p>
                <p class="text-sm text-gray-500">{{formatFileSize(selectedFile.size)}}</p>
              </div>
            </div>
          </div>

          <!-- Processing Status -->
          <div *ngIf="isProcessing" class="text-center py-8">
            <div class="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-white bg-primary-500">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing PDF...
            </div>
          </div>

          <!-- Error Message -->
          <div *ngIf="errorMessage" class="bg-red-50 border border-red-200 rounded-md p-4">
            <div class="flex">
              <svg class="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
              </svg>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-red-800">Error processing PDF</h3>
                <p class="mt-1 text-sm text-red-700">{{errorMessage}}</p>
              </div>
            </div>
          </div>

          <!-- Extracted Text Preview -->
          <div *ngIf="extractedText && !isProcessing" class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900">Extracted Text Preview</h3>
            <div class="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
              <pre class="text-sm text-gray-700 whitespace-pre-wrap">{{extractedText.substring(0, 1000)}}{{extractedText.length > 1000 ? '...' : ''}}</pre>
            </div>
          </div>

          <!-- Parsed Information -->
          <div *ngIf="parsedData && !isProcessing" [formGroup]="importForm" class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900">Extracted Information</h3>
            <div class="bg-blue-50 border border-blue-200 rounded-md p-4">
              <div class="flex">
                <svg class="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                </svg>
                <div class="ml-3">
                  <p class="text-sm text-blue-700">
                    Please review and edit the extracted information before saving. The automatic extraction may not be 100% accurate.
                  </p>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="form-label">First Name</label>
                <input type="text" formControlName="firstName" class="form-input">
              </div>
              <div>
                <label class="form-label">Last Name</label>
                <input type="text" formControlName="lastName" class="form-input">
              </div>
              <div>
                <label class="form-label">Email</label>
                <input type="email" formControlName="email" class="form-input">
              </div>
              <div>
                <label class="form-label">Phone</label>
                <input type="tel" formControlName="phone" class="form-input">
              </div>
              <div class="md:col-span-2">
                <label class="form-label">Address</label>
                <input type="text" formControlName="address" class="form-input">
              </div>
              <div class="md:col-span-2">
                <label class="form-label">Summary</label>
                <textarea formControlName="summary" rows="4" class="form-input"></textarea>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex justify-end space-x-4">
            <button type="button" (click)="goBack()" class="btn-secondary">Cancel</button>
            <button type="button" (click)="processPdf()" 
                    [disabled]="!selectedFile || isProcessing" 
                    class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
              Process PDF
            </button>
            <button type="button" (click)="saveCurriculum()" 
                    *ngIf="parsedData && !isProcessing"
                    class="btn-primary">
              Save Curriculum
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ImportPdfComponent {
  selectedFile: File | null = null;
  isProcessing = false;
  errorMessage = '';
  extractedText = '';
  parsedData: any = null;
  importForm: FormGroup;

  constructor(
    private pdfService: PdfService,
    private curriculumService: CurriculumService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.importForm = this.fb.group({
      firstName: [''],
      lastName: [''],
      email: [''],
      phone: [''],
      address: [''],
      summary: ['']
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      this.selectedFile = file;
      this.errorMessage = '';
      this.extractedText = '';
      this.parsedData = null;
    } else {
      this.errorMessage = 'Please select a valid PDF file.';
    }
  }

  async processPdf(): Promise<void> {
    if (!this.selectedFile) return;

    this.isProcessing = true;
    this.errorMessage = '';

    try {
      this.extractedText = await this.pdfService.extractTextFromPdf(this.selectedFile);
      this.parsedData = this.pdfService.parseCurriculumFromText(this.extractedText);
      
      // Populate the form with parsed data
      this.importForm.patchValue(this.parsedData);
    } catch (error) {
      this.errorMessage = 'Failed to process PDF. Please try again or check if the PDF is valid.';
      console.error('PDF processing error:', error);
    } finally {
      this.isProcessing = false;
    }
  }

  saveCurriculum(): void {
    const formValue = this.importForm.value;
    
    const curriculum = {
      firstName: formValue.firstName || '',
      lastName: formValue.lastName || '',
      email: formValue.email || '',
      phone: formValue.phone || '',
      address: formValue.address || '',
      summary: formValue.summary || '',
      education: [],
      workExperience: [],
      skills: [],
      languages: []
    };

    this.curriculumService.addCurriculum(curriculum);
    this.router.navigate(['/dashboard']);
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}