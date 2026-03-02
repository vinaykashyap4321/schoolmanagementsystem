import express from 'express';
import { getExams, getMessages } from '../controllers/commonController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect);

router.get('/messages', getMessages);
router.get('/exams', getExams);

export default router;
