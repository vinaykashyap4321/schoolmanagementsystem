const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Student = require('../models/Student');
const Staff = require('../models/Staff');
const Exam = require('../models/Exam');
const Message = require('../models/Message');

const createStudent = asyncHandler(async (req, res) => {
  const { name, email, password, className, section, rollNumber, phone } = req.body;

  const user = await User.create({ name, email, password, role: 'student' });
  const student = await Student.create({
    user: user._id,
    class: className,
    section,
    rollNumber,
    phone,
  });

  res.status(201).json(student);
});

const updateStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id).populate('user');
  if (!student) {
    res.status(404);
    throw new Error('Student not found');
  }

  const { name, email, className, section, rollNumber, phone } = req.body;
  if (name) student.user.name = name;
  if (email) student.user.email = email;
  if (className) student.class = className;
  if (section) student.section = section;
  if (rollNumber) student.rollNumber = rollNumber;
  if (phone) student.phone = phone;

  await student.user.save();
  await student.save();

  res.json(student);
});

const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    res.status(404);
    throw new Error('Student not found');
  }

  await User.findByIdAndDelete(student.user);
  await student.deleteOne();
  res.json({ message: 'Student deleted' });
});

const listStudents = asyncHandler(async (_req, res) => {
  const students = await Student.find().populate('user', 'name email role');
  res.json(students);
});

const createStaff = asyncHandler(async (req, res) => {
  const { name, email, password, subject, qualification } = req.body;
  const user = await User.create({ name, email, password, role: 'staff' });
  const staff = await Staff.create({ user: user._id, subject, qualification });
  res.status(201).json(staff);
});

const updateStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.findById(req.params.id).populate('user');
  if (!staff) {
    res.status(404);
    throw new Error('Staff not found');
  }

  const { name, email, subject, qualification } = req.body;
  if (name) staff.user.name = name;
  if (email) staff.user.email = email;
  if (subject) staff.subject = subject;
  if (qualification) staff.qualification = qualification;

  await staff.user.save();
  await staff.save();
  res.json(staff);
});

const deleteStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.findById(req.params.id);
  if (!staff) {
    res.status(404);
    throw new Error('Staff not found');
  }

  await User.findByIdAndDelete(staff.user);
  await staff.deleteOne();
  res.json({ message: 'Staff deleted' });
});

const listStaff = asyncHandler(async (_req, res) => {
  const staff = await Staff.find().populate('user', 'name email role');
  res.json(staff);
});

const listUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

const createExam = asyncHandler(async (req, res) => {
  const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(exam);
});

const listExams = asyncHandler(async (_req, res) => {
  const exams = await Exam.find().sort({ examDate: 1 });
  res.json(exams);
});

const sendAnnouncement = asyncHandler(async (req, res) => {
  const { message } = req.body;
  const announcement = await Message.create({
    sender: req.user._id,
    message,
    isAnnouncement: true,
  });
  res.status(201).json(announcement);
});

const analytics = asyncHandler(async (_req, res) => {
  const [students, staff, exams] = await Promise.all([
    Student.countDocuments(),
    Staff.countDocuments(),
    Exam.countDocuments(),
  ]);

  res.json({ students, staff, exams });
});

module.exports = {
  createStudent,
  updateStudent,
  deleteStudent,
  listStudents,
  createStaff,
  updateStaff,
  deleteStaff,
  listStaff,
  listUsers,
  createExam,
  listExams,
  sendAnnouncement,
  analytics,
};
