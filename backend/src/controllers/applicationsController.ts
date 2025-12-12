import { Request, Response } from 'express';
import { z } from 'zod';
import * as applicationService from '../services/applicationService';

const applySchema = z.object({
  jobId: z.coerce.number(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

const statusSchema = z.object({
  status: z.enum(['APPLIED', 'REVIEWING', 'INTERVIEW', 'OFFERED', 'REJECTED']),
});

const notesSchema = z.object({
  notes: z.string().optional(),
});

export const listApplications = async (_req: Request, res: Response) => {
  const apps = await applicationService.listApplications();
  res.json(apps);
};

export const getApplication = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const app = await applicationService.getApplicationById(id);
  if (!app) {
    return res.status(404).json({ message: 'Application not found' });
  }
  res.json(app);
};

export const submitApplication = async (req: Request, res: Response) => {
  const parsed = applySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }

  const resumePath = req.file ? `/uploads/${req.file.filename}` : undefined;

  const application = await applicationService.createApplication({
    jobId: parsed.data.jobId,
    candidate: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
    },
    notes: parsed.data.notes,
    resumePath,
  });

  res.status(201).json(application);
};

export const updateStatus = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }
  try {
    const updated = await applicationService.updateApplicationStatus(id, parsed.data.status);
    res.json(updated);
  } catch (error) {
    res.status(404).json({ message: 'Application not found' });
  }
};

export const updateNotes = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const parsed = notesSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }
  try {
    const updated = await applicationService.updateApplicationNotes(id, parsed.data.notes || '');
    res.json(updated);
  } catch (error) {
    res.status(404).json({ message: 'Application not found' });
  }
};


