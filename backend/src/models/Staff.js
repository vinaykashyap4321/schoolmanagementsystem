const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    subject: { type: String, required: true },
    qualification: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Staff', staffSchema);
