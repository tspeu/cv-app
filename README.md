app-cv-# Curriculum Manager

A modern Angular application for creating, managing, and importing professional curricula (CVs/resumes). This application provides a comprehensive solution for curriculum management with PDF import capabilities and a clean, professional interface.

## Features

### 🎯 Core Functionality
- **Create New Curricula**: Complete form-based curriculum creation with all essential sections
- **PDF Import**: Extract and parse information from existing PDF curricula
- **Dashboard Management**: Overview and management of all saved curricula
- **Professional Viewer**: Clean, print-ready curriculum display

### 📋 Curriculum Sections
- **Personal Information**: Name, contact details, photo upload, professional summary
- **Education**: Dynamic section for multiple educational backgrounds
- **Work Experience**: Comprehensive work history with descriptions and responsibilities
- **Skills & Languages**: Organized display of technical and soft skills, language proficiencies

### 🎨 Design Features
- Modern, responsive design with Tailwind CSS
- Apple-inspired clean aesthetics
- Mobile-first responsive layout
- Smooth animations and transitions
- Professional color scheme and typography

## Technology Stack

- **Frontend Framework**: Angular 17 (Standalone Components)
- **Styling**: Tailwind CSS with custom design system
- **Forms**: Angular Reactive Forms with validation
- **PDF Processing**: PDF.js for text extraction
- **Data Storage**: Browser Local Storage
- **Routing**: Angular Router with lazy loading

## Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd curriculum-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Application Structure

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/           # Main dashboard view
│   │   ├── create-cv/           # Curriculum creation form
│   │   ├── import-pdf/          # PDF import functionality
│   │   └── cv-viewer/           # Curriculum display view
│   ├── models/
│   │   └── curriculum.model.ts  # Data models and interfaces
│   ├── services/
│   │   ├── curriculum.service.ts # Curriculum data management
│   │   └── pdf.service.ts       # PDF processing service
│   ├── app.component.ts         # Root component with navigation
│   └── app.routes.ts           # Application routing configuration
├── styles.css                  # Global styles and Tailwind configuration
└── index.html                  # Application entry point
```

## Usage Guide

### Creating a New Curriculum

1. **Navigate to Create CV**: Click "Create New CV" from the dashboard
2. **Fill Personal Information**: Enter basic details and upload a photo
3. **Add Education**: Use the "Add Education" button to include educational background
4. **Add Work Experience**: Include professional experience with detailed descriptions
5. **Add Skills & Languages**: List relevant skills and language proficiencies
6. **Save**: Click "Create Curriculum" to save your CV

### Importing from PDF

1. **Navigate to Import**: Click "Import PDF" from the dashboard
2. **Upload File**: Select a PDF file containing curriculum information
3. **Process**: Click "Process PDF" to extract text content
4. **Review & Edit**: Verify and modify the extracted information
5. **Save**: Click "Save Curriculum" to add to your collection

### Managing Curricula

- **View**: Click "View Details" on any curriculum card to see the full display
- **Edit**: Use the edit button in the viewer (feature ready for implementation)
- **Delete**: Remove curricula using the delete button with confirmation

## Key Components

### Dashboard Component
- Displays all saved curricula in a card-based layout
- Provides quick access to creation and import functions
- Shows curriculum previews with key information

### Create CV Component
- Comprehensive form with validation
- Dynamic sections for education and work experience
- Photo upload with preview functionality
- Responsive design for all screen sizes

### Import PDF Component
- File upload with drag-and-drop support
- PDF text extraction using PDF.js
- Basic parsing for common CV fields
- Editable form for extracted information

### CV Viewer Component
- Professional, print-ready layout
- Organized sections for all curriculum data
- Clean typography and spacing
- Action buttons for editing and deletion

## Data Management

### Local Storage
The application uses browser Local Storage for data persistence:
- Curricula are stored as JSON objects
- Automatic saving and loading on application start
- No external database required for basic functionality

### Data Models
Structured TypeScript interfaces ensure type safety:
- `Curriculum`: Main curriculum interface
- `Education`: Educational background structure
- `WorkExperience`: Professional experience structure

## Styling and Design

### Design System
- **Colors**: Primary blue palette with neutral grays
- **Typography**: Clean, readable font hierarchy
- **Spacing**: Consistent 8px grid system
- **Components**: Reusable button and form styles

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Flexible grid layouts
- Touch-friendly interface elements

## PDF Processing

### Text Extraction
- Uses PDF.js library for client-side processing
- Extracts text content from all PDF pages
- Handles various PDF formats and encodings

### Information Parsing
- Basic pattern matching for common fields
- Email and phone number extraction
- Name identification from document structure
- Extensible parsing logic for future enhancements

## Future Enhancements

### Planned Features
- **Export to PDF**: Generate professional PDF output
- **Templates**: Multiple curriculum templates and themes
- **Cloud Storage**: Integration with cloud storage services
- **Advanced Parsing**: Enhanced AI-powered PDF parsing
- **Collaboration**: Sharing and collaboration features

### Technical Improvements
- **Testing**: Comprehensive unit and integration tests
- **Accessibility**: Enhanced WCAG compliance
- **Performance**: Optimization for large datasets
- **PWA**: Progressive Web App capabilities

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, questions, or feature requests, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using Angular and modern web technologies**

Key Sections Covered:
📖 Overview & Features
Complete feature list with emojis for visual appeal
Core functionality explanation
Design highlights
🛠 Technical Details
Technology stack breakdown
Installation and setup instructions
Build and deployment commands
🏗 Architecture
Detailed file structure
Component explanations
Service descriptions
📱 Usage Guide
Step-by-step instructions for each feature
Creating curricula walkthrough
PDF import process
Management operations
🎨 Design System
Styling approach and principles
Responsive design strategy
Color scheme and typography
🔧 Technical Implementation
Data management approach
PDF processing details
Local storage usage
🚀 Future Roadmap
Planned enhancements
Technical improvements
Feature expansion ideas
Api implementation
