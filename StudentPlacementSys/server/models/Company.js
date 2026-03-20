import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  visitDate: { type: Date, required: true },
  jobRole: { type: String, required: true },
  packageLPA: { type: Number, required: true },
  minCGPA: { type: Number, required: true },
  eligibleDepartments: [{ type: String }]
}, { timestamps: true });

export default mongoose.model('Company', companySchema);
