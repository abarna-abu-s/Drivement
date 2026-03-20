import mongoose from 'mongoose';

const placementSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  offerStatus: { type: String, enum: ['Offered', 'Accepted', 'Rejected'], default: 'Offered' },
  joiningDate: { type: Date },
  packageOffered: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model('Placement', placementSchema);
