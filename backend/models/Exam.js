import mongoose from 'mongoose';

const examSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true },
    examDate: { type: Date, required: true },
    className: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Exam', examSchema);
