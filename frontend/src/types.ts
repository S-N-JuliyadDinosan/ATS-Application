export type Job = {
  id: number;
  title: string;
  description: string;
  location?: string;
  department?: string;
  createdAt?: string;
};

export type Candidate = {
  id: number;
  name: string;
  email: string;
  phone?: string;
  resumeUrl?: string;
};

export type Application = {
  id: number;
  status: ApplicationStatus;
  notes?: string;
  resumePath?: string;
  appliedAt?: string;
  job: Job;
  candidate: Candidate;
};

export type ApplicationStatus = 'APPLIED' | 'REVIEWING' | 'INTERVIEW' | 'OFFERED' | 'REJECTED';


