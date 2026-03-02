const express = require('express');
const ctrl = require('../controllers/staffController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorize('staff'));

router.get('/dashboard', ctrl.dashboard);
router.get('/students', ctrl.assignedStudents);
router.post('/attendance', ctrl.markAttendance);
router.post('/marks', ctrl.uploadMarks);
router.post('/exams', ctrl.scheduleExam);
router.post('/messages', ctrl.sendMessage);

module.exports = router;
