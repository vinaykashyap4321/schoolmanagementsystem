import mongoose from 'mongoose';

const marksSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    subject: { type: String, required: true },
    marks: { type: Number, min: 0, max: 100, required: true },
    exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true }
  },
  { timestamps: true }
);

marksSchema.index({ student: 1, subject: 1, exam: 1 }, { unique: true });

export default mongoose.model('Marks', marksSchema);
