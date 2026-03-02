import User from '../models/User.js';
import Student from '../models/Student.js';
import Staff from '../models/Staff.js';
import Exam from '../models/Exam.js';
import Message from '../models/Message.js';
import { sendEmail } from '../utils/sendEmail.js';

export const getAnalytics = async (req, res) => {
  const [students, staff, exams] = await Promise.all([
    Student.countDocuments(),
    Staff.countDocuments(),
    Exam.countDocuments()
  ]);

  res.json({ students, staff, exams });
};

export const getAllUsers = async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
};

export const createStudent = async (req, res) => {
  const { name, email, password, className, section, rollNumber, phone } = req.body;
  const user = await User.create({ name, email, password, role: 'student' });
  const student = await Student.create({ user: user._id, className, section, rollNumber, phone });
  res.status(201).json({ user, student });
};

export const updateStudent = async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  Object.assign(student, req.body);
  await student.save();
  res.json(student);
};

export const deleteStudent = async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  await User.findByIdAndDelete(student.user);
  await student.deleteOne();
  res.json({ message: 'Student deleted' });
};

export const createStaff = async (req, res) => {
  const { name, email, password, subject, qualification } = req.body;
  const user = await User.create({ name, email, password, role: 'staff' });
  const staff = await Staff.create({ user: user._id, subject, qualification });
  res.status(201).json({ user, staff });
};

export const updateStaff = async (req, res) => {
  const staff = await Staff.findById(req.params.id);
  if (!staff) return res.status(404).json({ message: 'Staff not found' });
  Object.assign(staff, req.body);
  await staff.save();
  res.json(staff);
};

export const deleteStaff = async (req, res) => {
  const staff = await Staff.findById(req.params.id);
  if (!staff) return res.status(404).json({ message: 'Staff not found' });
  await User.findByIdAndDelete(staff.user);
  await staff.deleteOne();
  res.json({ message: 'Staff deleted' });
};

export const createExam = async (req, res) => {
  const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(exam);
};

export const deleteExam = async (req, res) => {
  await Exam.findByIdAndDelete(req.params.id);
  res.json({ message: 'Exam removed' });
};

export const sendAnnouncement = async (req, res) => {
  const { message } = req.body;
  const announcement = await Message.create({
    sender: req.user._id,
    message,
    isAnnouncement: true
  });

  const users = await User.find().select('email');
  await Promise.all(
    users.map((u) =>
      sendEmail({
        to: u.email,
        subject: 'School Announcement',
        text: message
      })
    )
  );

  res.status(201).json(announcement);
};
