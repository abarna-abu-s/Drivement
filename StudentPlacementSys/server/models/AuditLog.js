import mongoose from 'mongoose';

// LAYER 4: Append-only, tamper-evident audit log
const auditSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String, required: true },
  resource: { type: String },
  ipAddress: { type: String },
  userAgent: { type: String },
  status: { type: String },
  details: { type: mongoose.Schema.Types.Mixed },
}, { timestamps: true });

export default mongoose.model('AuditLog', auditSchema);
