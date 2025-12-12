import { Request, Response } from 'express';
import { z } from 'zod';
import * as jobService from '../services/jobService';

const jobSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  location: z.string().optional(),
  department: z.string().optional(),
});

export const listJobs = async (_req: Request, res: Response) => {
  const jobs = await jobService.listJobs();
  res.json(jobs);
};

export const getJob = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const job = await jobService.getJobById(id);
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }
  res.json(job);
};

export const createJob = async (req: Request, res: Response) => {
  const parsed = jobSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }

  const job = await jobService.createJob(parsed.data);
  res.status(201).json(job);
};

export const updateJob = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const parsed = jobSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }
  try {
    const job = await jobService.updateJob(id, parsed.data);
    res.json(job);
  } catch (error) {
    res.status(404).json({ message: 'Job not found' });
  }
};

export const deleteJob = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    await jobService.deleteJob(id);
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ message: 'Job not found' });
  }
};


