const asyncHandler = require('express-async-handler');
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');
const Marks = require('../models/Marks');
const Exam = require('../models/Exam');
const Message = require('../models/Message');

const getStudentProfile = asyncHandler(async (req, res) => {
  const student = await Student.findOne({ user: req.user._id }).populate('user', 'name email role avatarUrl');
  if (!student) {
    res.status(404);
    throw new Error('Student profile not found');
  }
  res.json(student);
});

const attendanceSummary = asyncHandler(async (req, res) => {
  const student = await Student.findOne({ user: req.user._id });
  const records = await Attendance.find({ student: student._id });
  const total = records.length;
  const present = records.filter((r) => r.status === 'present').length;
  const percentage = total ? Number(((present / total) * 100).toFixed(2)) : 0;

  res.json({ total, present, absent: total - present, percentage, records });
});

const marksSummary = asyncHandler(async (req, res) => {
  const student = await Student.findOne({ user: req.user._id });
  const marks = await Marks.find({ student: student._id }).populate('exam', 'subject examDate class');
  res.json(marks);
});

const examSchedule = asyncHandler(async (req, res) => {
  const student = await Student.findOne({ user: req.user._id });
  const exams = await Exam.find({ class: student.class }).sort({ examDate: 1 });
  res.json(exams);
});

const inbox = asyncHandler(async (req, res) => {
  const messages = await Message.find({
    $or: [{ receiver: req.user._id }, { isAnnouncement: true }],
  })
    .populate('sender', 'name role')
    .sort({ createdAt: -1 });

  res.json(messages);
});

module.exports = {
  getStudentProfile,
  attendanceSummary,
  marksSummary,
  examSchedule,
  inbox,
};
