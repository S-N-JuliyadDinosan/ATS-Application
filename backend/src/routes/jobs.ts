import { Router } from 'express';
import * as jobsController from '../controllers/jobsController';

const router = Router();

router.get('/', jobsController.listJobs);
router.post('/', jobsController.createJob);
router.get('/:id', jobsController.getJob);
router.put('/:id', jobsController.updateJob);
router.delete('/:id', jobsController.deleteJob);

export default router;


