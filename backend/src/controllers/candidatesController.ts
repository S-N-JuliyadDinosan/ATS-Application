import { Request, Response } from 'express';
import * as candidateService from '../services/candidateService';

export const listCandidates = async (_req: Request, res: Response) => {
  const candidates = await candidateService.listCandidates();
  res.json(candidates);
};

export const getCandidate = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const candidate = await candidateService.getCandidateById(id);
  if (!candidate) {
    return res.status(404).json({ message: 'Candidate not found' });
  }
  res.json(candidate);
};


