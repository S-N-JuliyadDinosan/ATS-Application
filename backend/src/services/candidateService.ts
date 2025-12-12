import { db } from '../lib/database';
import { CandidatePayload } from '../types';

export const listCandidates = () => {
  return db.prepare('SELECT * FROM Candidate ORDER BY createdAt DESC').all();
};

export const getCandidateById = (id: number) => {
  const candidate = db.prepare('SELECT * FROM Candidate WHERE id = ?').get(id);
  if (candidate) {
    const applications = db.prepare('SELECT * FROM Application WHERE candidateId = ?').all(id);
    return { ...candidate, applications };
  }
  return null;
};

export const upsertCandidateByEmail = (payload: CandidatePayload) => {
  const existing = db.prepare('SELECT * FROM Candidate WHERE email = ?').get(payload.email);
  
  if (existing) {
    const stmt = db.prepare(`
      UPDATE Candidate 
      SET name = @name, phone = @phone, resumeUrl = @resumeUrl
      WHERE email = @email
    `);
    stmt.run(payload);
    return db.prepare('SELECT * FROM Candidate WHERE email = ?').get(payload.email);
  } else {
    const stmt = db.prepare(`
      INSERT INTO Candidate (name, email, phone, resumeUrl)
      VALUES (@name, @email, @phone, @resumeUrl)
    `);
    const info = stmt.run(payload);
    return db.prepare('SELECT * FROM Candidate WHERE id = ?').get(info.lastInsertRowid);
  }
};


