import express from 'express';
import {
  markAttendance,
  scheduleExam,
  sendMessage,
  staffOverview,
  uploadMarks
} from '../controllers/staffController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect, authorize('staff'));

router.get('/overview', staffOverview);
router.post('/attendance', markAttendance);
router.post('/marks', uploadMarks);
router.post('/exams', scheduleExam);
router.post('/messages', sendMessage);

export default router;
