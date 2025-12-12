import { Router } from 'express';
import * as candidatesController from '../controllers/candidatesController';

const router = Router();

router.get('/', candidatesController.listCandidates);
router.get('/:id', candidatesController.getCandidate);

export default router;


