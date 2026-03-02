import Attendance from '../models/Attendance.js';
import Exam from '../models/Exam.js';
import Marks from '../models/Marks.js';
import Message from '../models/Message.js';
import Student from '../models/Student.js';
import Staff from '../models/Staff.js';

export const staffOverview = async (req, res) => {
  const staffProfile = await Staff.findOne({ user: req.user._id });
  const students = await Student.find({ assignedStaff: req.user._id }).populate('user', 'name email');
  const exams = await Exam.find({ createdBy: req.user._id });
  res.json({ staffProfile, students, examsCount: exams.length });
};

export const markAttendance = async (req, res) => {
  const { studentId, subject, date, status } = req.body;
  const attendance = await Attendance.findOneAndUpdate(
    { student: studentId, subject, date },
    { status, markedBy: req.user._id },
    { new: true, upsert: true }
  );
  res.status(201).json(attendance);
};

export const uploadMarks = async (req, res) => {
  const { studentId, subject, marks, examId } = req.body;
  const mark = await Marks.findOneAndUpdate(
    { student: studentId, subject, exam: examId },
    { marks },
    { upsert: true, new: true }
  );
  res.status(201).json(mark);
};

export const scheduleExam = async (req, res) => {
  const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(exam);
};

export const sendMessage = async (req, res) => {
  const { receiver, message } = req.body;
  const msg = await Message.create({ sender: req.user._id, receiver, message });
  res.status(201).json(msg);
};
