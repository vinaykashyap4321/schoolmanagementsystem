const asyncHandler = require('express-async-handler');
const Attendance = require('../models/Attendance');
const Marks = require('../models/Marks');
const Exam = require('../models/Exam');
const Staff = require('../models/Staff');
const Student = require('../models/Student');
const Message = require('../models/Message');
const User = require('../models/User');

const markAttendance = asyncHandler(async (req, res) => {
  const { studentId, subject, date, status } = req.body;
  const attendance = await Attendance.findOneAndUpdate(
    { student: studentId, subject, date: new Date(date) },
    { student: studentId, subject, date: new Date(date), status, markedBy: req.user._id },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(201).json(attendance);
});

const uploadMarks = asyncHandler(async (req, res) => {
  const { studentId, subject, marks, examId } = req.body;
  const result = await Marks.findOneAndUpdate(
    { student: studentId, subject, exam: examId },
    { student: studentId, subject, marks, exam: examId },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(201).json(result);
});

const scheduleExam = asyncHandler(async (req, res) => {
  const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(exam);
});

const assignedStudents = asyncHandler(async (req, res) => {
  const staff = await Staff.findOne({ user: req.user._id });
  if (!staff) {
    res.status(404);
    throw new Error('Staff profile not found');
  }

  const students = await Student.find().populate('user', 'name email');
  res.json({ subject: staff.subject, students });
});

const sendMessage = asyncHandler(async (req, res) => {
  const { receiverId, message } = req.body;
  const receiver = await User.findById(receiverId);
  if (!receiver) {
    res.status(404);
    throw new Error('Receiver not found');
  }

  const sent = await Message.create({ sender: req.user._id, receiver: receiverId, message });
  res.status(201).json(sent);
});

const dashboard = asyncHandler(async (req, res) => {
  const staff = await Staff.findOne({ user: req.user._id });
  const [attendanceCount, marksCount, examsCount] = await Promise.all([
    Attendance.countDocuments({ markedBy: req.user._id }),
    Marks.countDocuments(),
    Exam.countDocuments({ createdBy: req.user._id }),
  ]);

  res.json({
    subject: staff?.subject || 'N/A',
    attendanceCount,
    marksCount,
    examsCount,
  });
});

module.exports = {
  markAttendance,
  uploadMarks,
  scheduleExam,
  assignedStudents,
  sendMessage,
  dashboard,
};
