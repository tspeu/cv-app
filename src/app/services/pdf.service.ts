import { Injectable } from '@angular/core';
import * as pdfjsLib from 'pdfjs-dist';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  async extractTextFromPdf(file: File): Promise<string> {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
      let fullText = '';
      
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(' ');
        fullText += pageText + '\n';
      }
      
      return fullText;
    } catch (error) {
      console.error('Error extracting text from PDF:', error);
      throw new Error('Failed to extract text from PDF');
    }
  }

  parseCurriculumFromText(text: string): any {
    const lines = text.split('\n').filter(line => line.trim());
    
    // Basic parsing logic - this can be enhanced with more sophisticated NLP
    const curriculum = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      summary: '',
      education: [],
      workExperience: [],
      skills: [],
      languages: []
    };

    // Extract email
    const emailMatch = text.match(/[\w\.-]+@[\w\.-]+\.\w+/);
    if (emailMatch) {
      curriculum.email = emailMatch[0];
    }

    // Extract phone
    const phoneMatch = text.match(/[\+]?[1-9]?[\d\s\-\(\)]{10,}/);
    if (phoneMatch) {
      curriculum.phone = phoneMatch[0];
    }

    // Extract name (assuming it's in the first few lines)
    const namePattern = /^[A-Z][a-z]+\s+[A-Z][a-z]+/;
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const nameMatch = lines[i].match(namePattern);
      if (nameMatch) {
        const nameParts = nameMatch[0].split(' ');
        curriculum.firstName = nameParts[0];
        curriculum.lastName = nameParts.slice(1).join(' ');
        break;
      }
    }

    return curriculum;
  }
}