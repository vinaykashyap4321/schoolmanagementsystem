import express from 'express';
import { studentDashboard } from '../controllers/studentController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect, authorize('student'));

router.get('/dashboard', studentDashboard);

export default router;
