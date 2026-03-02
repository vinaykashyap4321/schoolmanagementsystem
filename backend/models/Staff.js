import mongoose from 'mongoose';

const staffSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    subject: { type: String, required: true },
    qualification: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Staff', staffSchema);
