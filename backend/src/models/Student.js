import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  cedula: { type: String, required: true, unique: true },
  nombres: { type: String, required: true },
  apellidos: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  telefono: { type: String }
}, { timestamps: true });

studentSchema.set('toJSON', { transform: (doc, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; } });

export default mongoose.model('Student', studentSchema);
