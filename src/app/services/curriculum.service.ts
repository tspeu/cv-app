import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Curriculum } from '../models/curriculum.model';

@Injectable({
  providedIn: 'root'
})
export class CurriculumService {
  private curriculumsSubject = new BehaviorSubject<Curriculum[]>([]);
  public curriculums$ = this.curriculumsSubject.asObservable();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem('curriculums');
    if (stored) {
      const curriculums = JSON.parse(stored);
      this.curriculumsSubject.next(curriculums);
    }
  }

  private saveToStorage(curriculums: Curriculum[]): void {
    localStorage.setItem('curriculums', JSON.stringify(curriculums));
  }

  getCurriculums(): Observable<Curriculum[]> {
    return this.curriculums$;
  }

  getCurriculumById(id: string): Observable<Curriculum | undefined> {
    return new Observable(observer => {
      const curriculums = this.curriculumsSubject.value;
      const curriculum = curriculums.find(cv => cv.id === id);
      observer.next(curriculum);
      observer.complete();
    });
  }

  addCurriculum(curriculum: Omit<Curriculum, 'id' | 'createdAt' | 'updatedAt'>): void {
    const newCurriculum: Curriculum = {
      ...curriculum,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentCurriculums = this.curriculumsSubject.value;
    const updatedCurriculums = [...currentCurriculums, newCurriculum];
    
    this.curriculumsSubject.next(updatedCurriculums);
    this.saveToStorage(updatedCurriculums);
  }

  updateCurriculum(id: string, updates: Partial<Curriculum>): void {
    const currentCurriculums = this.curriculumsSubject.value;
    const updatedCurriculums = currentCurriculums.map(cv => 
      cv.id === id 
        ? { ...cv, ...updates, updatedAt: new Date() }
        : cv
    );
    
    this.curriculumsSubject.next(updatedCurriculums);
    this.saveToStorage(updatedCurriculums);
  }

  deleteCurriculum(id: string): void {
    const currentCurriculums = this.curriculumsSubject.value;
    const updatedCurriculums = currentCurriculums.filter(cv => cv.id !== id);
    
    this.curriculumsSubject.next(updatedCurriculums);
    this.saveToStorage(updatedCurriculums);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}