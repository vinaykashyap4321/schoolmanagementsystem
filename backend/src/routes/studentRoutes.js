const express = require('express');
const ctrl = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorize('student'));

router.get('/profile', ctrl.getStudentProfile);
router.get('/attendance', ctrl.attendanceSummary);
router.get('/marks', ctrl.marksSummary);
router.get('/exams', ctrl.examSchedule);
router.get('/messages', ctrl.inbox);

module.exports = router;
