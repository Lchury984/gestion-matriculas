import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  creditos: { type: Number, default: 0 }
}, { timestamps: true });

subjectSchema.set('toJSON', { transform: (doc, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; } });

export default mongoose.model('Subject', subjectSchema);
