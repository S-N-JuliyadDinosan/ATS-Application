import { db } from '../lib/database';
import { ApplicationPayload, StatusType } from '../types';
import { upsertCandidateByEmail } from './candidateService';

export const listApplications = () => {
  const applications = db.prepare(`
    SELECT 
      a.*,
      j.title as job_title, j.description as job_description, j.location as job_location, j.department as job_department,
      c.name as candidate_name, c.email as candidate_email, c.phone as candidate_phone, c.resumeUrl as candidate_resumeUrl
    FROM Application a
    LEFT JOIN Job j ON a.jobId = j.id
    LEFT JOIN Candidate c ON a.candidateId = c.id
    ORDER BY a.appliedAt DESC
  `).all() as any[];

  return applications.map((app: any) => ({
    id: app.id,
    status: app.status,
    notes: app.notes,
    resumePath: app.resumePath,
    appliedAt: app.appliedAt,
    jobId: app.jobId,
    candidateId: app.candidateId,
    job: {
      id: app.jobId,
      title: app.job_title,
      description: app.job_description,
      location: app.job_location,
      department: app.job_department,
    },
    candidate: {
      id: app.candidateId,
      name: app.candidate_name,
      email: app.candidate_email,
      phone: app.candidate_phone,
      resumeUrl: app.candidate_resumeUrl,
    },
  }));
};

export const getApplicationById = (id: number) => {
  const app = db.prepare(`
    SELECT 
      a.*,
      j.id as job_id, j.title as job_title, j.description as job_description, j.location as job_location, j.department as job_department,
      c.id as candidate_id, c.name as candidate_name, c.email as candidate_email, c.phone as candidate_phone, c.resumeUrl as candidate_resumeUrl
    FROM Application a
    LEFT JOIN Job j ON a.jobId = j.id
    LEFT JOIN Candidate c ON a.candidateId = c.id
    WHERE a.id = ?
  `).get(id) as any;

  if (!app) return null;

  return {
    id: app.id,
    status: app.status,
    notes: app.notes,
    resumePath: app.resumePath,
    appliedAt: app.appliedAt,
    jobId: app.jobId,
    candidateId: app.candidateId,
    job: {
      id: app.job_id,
      title: app.job_title,
      description: app.job_description,
      location: app.job_location,
      department: app.job_department,
    },
    candidate: {
      id: app.candidate_id,
      name: app.candidate_name,
      email: app.candidate_email,
      phone: app.candidate_phone,
      resumeUrl: app.candidate_resumeUrl,
    },
  };
};

export const createApplication = async (payload: ApplicationPayload) => {
  const candidate = upsertCandidateByEmail({
    ...payload.candidate,
    resumeUrl: payload.resumePath ?? payload.candidate.resumeUrl,
  }) as any;

  const stmt = db.prepare(`
    INSERT INTO Application (jobId, candidateId, status, resumePath, notes)
    VALUES (@jobId, @candidateId, 'APPLIED', @resumePath, @notes)
  `);
  
  const info = stmt.run({
    jobId: payload.jobId,
    candidateId: candidate.id,
    resumePath: payload.resumePath ?? candidate.resumeUrl,
    notes: payload.notes,
  });

  return getApplicationById(info.lastInsertRowid as number);
};

export const updateApplicationStatus = (id: number, status: StatusType) => {
  const stmt = db.prepare('UPDATE Application SET status = ? WHERE id = ?');
  stmt.run(status, id);
  return getApplicationById(id);
};

export const updateApplicationNotes = (id: number, notes: string) => {
  const stmt = db.prepare('UPDATE Application SET notes = ? WHERE id = ?');
  stmt.run(notes, id);
  return getApplicationById(id);
};


