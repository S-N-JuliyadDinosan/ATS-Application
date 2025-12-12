import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'ats.db');
export const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database tables
export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS Job (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      location TEXT,
      department TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS Candidate (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT,
      resumeUrl TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS Application (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      status TEXT DEFAULT 'APPLIED' CHECK(status IN ('APPLIED', 'REVIEWING', 'INTERVIEW', 'OFFERED', 'REJECTED')),
      notes TEXT,
      resumePath TEXT,
      appliedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      jobId INTEGER NOT NULL,
      candidateId INTEGER NOT NULL,
      FOREIGN KEY (jobId) REFERENCES Job(id),
      FOREIGN KEY (candidateId) REFERENCES Candidate(id)
    );
  `);
}

// Initialize on import
initDatabase();

