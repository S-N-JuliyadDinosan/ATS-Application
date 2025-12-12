import express from 'express';
import cors from 'cors';
import path from 'path';
import authRouter from './routes/auth';
import jobsRouter from './routes/jobs';
import candidatesRouter from './routes/candidates';
import applicationsRouter from './routes/applications';

const app = express();
const uploadsDir = path.join(process.cwd(), 'uploads');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(uploadsDir));

// Auth routes (public - anyone can try to login)
app.use('/api/auth', authRouter);

// Job routes (public - anyone can view jobs)
app.use('/api/jobs', jobsRouter);

// Application routes (mixed: public /apply, protected /applications)
app.use('/api', applicationsRouter);

// Candidate routes (protected - admin only)
app.use('/api/candidates', candidatesRouter);

export default app;


