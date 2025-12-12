import { db } from '../lib/database';
import { JobPayload } from '../types';

export const listJobs = () => {
  return db.prepare('SELECT * FROM Job ORDER BY createdAt DESC').all();
};

export const getJobById = (id: number) => {
  return db.prepare('SELECT * FROM Job WHERE id = ?').get(id);
};

export const createJob = (payload: JobPayload) => {
  const stmt = db.prepare(`
    INSERT INTO Job (title, description, location, department)
    VALUES (@title, @description, @location, @department)
  `);
  const info = stmt.run(payload);
  return db.prepare('SELECT * FROM Job WHERE id = ?').get(info.lastInsertRowid);
};

export const updateJob = (id: number, payload: JobPayload) => {
  const stmt = db.prepare(`
    UPDATE Job 
    SET title = @title, description = @description, location = @location, 
        department = @department, updatedAt = CURRENT_TIMESTAMP
    WHERE id = @id
  `);
  stmt.run({ ...payload, id });
  return db.prepare('SELECT * FROM Job WHERE id = ?').get(id);
};

export const deleteJob = (id: number) => {
  const stmt = db.prepare('DELETE FROM Job WHERE id = ?');
  stmt.run(id);
};


