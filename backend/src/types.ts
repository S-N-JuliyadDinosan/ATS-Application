export type JobPayload = {
  title: string;
  description: string;
  location?: string;
  department?: string;
};

export type CandidatePayload = {
  name: string;
  email: string;
  phone?: string;
  resumeUrl?: string;
};

export type ApplicationPayload = {
  jobId: number;
  candidate: CandidatePayload;
  notes?: string;
  resumePath?: string;
};

export type StatusType = 'APPLIED' | 'REVIEWING' | 'INTERVIEW' | 'OFFERED' | 'REJECTED';


