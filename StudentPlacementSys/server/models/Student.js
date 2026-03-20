import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  cgpa: { type: Number, required: true },
  skills: [{ type: String }],
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  resumeLink: { type: String },
  isPlaced: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
