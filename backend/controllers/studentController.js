import Attendance from '../models/Attendance.js';
import Exam from '../models/Exam.js';
import Marks from '../models/Marks.js';
import Message from '../models/Message.js';
import Student from '../models/Student.js';

export const studentDashboard = async (req, res) => {
  const student = await Student.findOne({ user: req.user._id }).populate('user', 'name email avatarUrl');
  if (!student) return res.status(404).json({ message: 'Student profile not found' });

  const [attendance, marks, exams, messages] = await Promise.all([
    Attendance.find({ student: student._id }),
    Marks.find({ student: student._id }).populate('exam', 'subject examDate className'),
    Exam.find({ className: student.className }).sort({ examDate: 1 }),
    Message.find({ $or: [{ receiver: req.user._id }, { isAnnouncement: true }] }).populate('sender', 'name role')
  ]);

  const percentage =
    attendance.length === 0
      ? 0
      : Number(((attendance.filter((a) => a.status === 'present').length / attendance.length) * 100).toFixed(2));

  res.json({ student, attendancePercentage: percentage, marks, exams, messages });
};
