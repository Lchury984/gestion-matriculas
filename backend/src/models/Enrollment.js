import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema({
  estudiante: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  materia: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  periodo: { type: String, required: true },
  estado: { type: String, enum: ['activa','retirada'], default: 'activa' }
}, { timestamps: true });

enrollmentSchema.index({ estudiante:1, materia:1, periodo:1 }, { unique: true });

enrollmentSchema.set('toJSON', { transform: (doc, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; } });

export default mongoose.model('Enrollment', enrollmentSchema);
