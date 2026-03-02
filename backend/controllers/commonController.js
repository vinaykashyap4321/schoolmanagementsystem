import Message from '../models/Message.js';
import Exam from '../models/Exam.js';

export const getMessages = async (req, res) => {
  const messages = await Message.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }, { isAnnouncement: true }]
  })
    .populate('sender', 'name role')
    .populate('receiver', 'name role')
    .sort({ createdAt: -1 });

  res.json(messages);
};

export const getExams = async (req, res) => {
  const exams = await Exam.find().sort({ examDate: 1 });
  res.json(exams);
};
