const mongoose = require('mongoose');

const marksSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    subject: { type: String, required: true },
    marks: { type: Number, required: true, min: 0, max: 100 },
    exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  },
  { timestamps: true }
);

marksSchema.index({ student: 1, subject: 1, exam: 1 }, { unique: true });

module.exports = mongoose.model('Marks', marksSchema);
