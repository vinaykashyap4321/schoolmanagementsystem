import User from '../models/User.js';
import Student from '../models/Student.js';
import Staff from '../models/Staff.js';
import { generateToken } from '../utils/generateToken.js';

export const register = async (req, res) => {
  const { name, email, password, role, className, section, rollNumber, phone, subject, qualification } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'Email already exists' });

  const user = await User.create({ name, email, password, role });

  if (role === 'student') {
    await Student.create({ user: user._id, className, section, rollNumber, phone });
  }

  if (role === 'staff') {
    await Staff.create({ user: user._id, subject, qualification });
  }

  const token = generateToken({ id: user._id, role: user.role });
  return res.status(201).json({
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = generateToken({ id: user._id, role: user.role });
  return res.json({
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
};

export const me = async (req, res) => {
  return res.json(req.user);
};
