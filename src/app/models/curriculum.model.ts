export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  responsibilities: string[];
}

export interface Curriculum {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  photoUrl?: string;
  summary: string;
  education: Education[];
  workExperience: WorkExperience[];
  skills: string[];
  languages: string[];
  createdAt: Date;
  updatedAt: Date;
}