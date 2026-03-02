const express = require('express');
const ctrl = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/analytics', ctrl.analytics);
router.get('/users', ctrl.listUsers);
router
  .route('/students')
  .get(ctrl.listStudents)
  .post(ctrl.createStudent);
router
  .route('/students/:id')
  .put(ctrl.updateStudent)
  .delete(ctrl.deleteStudent);

router
  .route('/staff')
  .get(ctrl.listStaff)
  .post(ctrl.createStaff);
router
  .route('/staff/:id')
  .put(ctrl.updateStaff)
  .delete(ctrl.deleteStaff);

router.route('/exams').get(ctrl.listExams).post(ctrl.createExam);
router.post('/announcements', ctrl.sendAnnouncement);

module.exports = router;
