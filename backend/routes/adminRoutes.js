import express from 'express';
import {
  createExam,
  createStaff,
  createStudent,
  deleteExam,
  deleteStaff,
  deleteStudent,
  getAllUsers,
  getAnalytics,
  sendAnnouncement,
  updateStaff,
  updateStudent
} from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect, authorize('admin'));

router.get('/analytics', getAnalytics);
router.get('/users', getAllUsers);
router.post('/students', createStudent);
router.put('/students/:id', updateStudent);
router.delete('/students/:id', deleteStudent);
router.post('/staff', createStaff);
router.put('/staff/:id', updateStaff);
router.delete('/staff/:id', deleteStaff);
router.post('/exams', createExam);
router.delete('/exams/:id', deleteExam);
router.post('/announcements', sendAnnouncement);

export default router;
