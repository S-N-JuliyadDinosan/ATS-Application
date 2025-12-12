import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import * as applicationsController from '../controllers/applicationsController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

// Public routes - anyone can view applications and submit
router.get('/applications', applicationsController.listApplications);
router.get('/applications/:id', applicationsController.getApplication);
router.post('/apply', upload.single('resume'), applicationsController.submitApplication);

// Protected routes - only logged in admin can change status and notes
router.patch('/applications/:id/status', authenticateToken, applicationsController.updateStatus);
router.patch('/applications/:id/notes', authenticateToken, applicationsController.updateNotes);

export default router;


