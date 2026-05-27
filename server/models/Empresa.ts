import mongoose, { Schema, Document } from 'mongoose';

export interface IEmpresa extends Document {
  nombre: string;
  rut: string;
  admin_id: mongoose.Types.ObjectId; // El Admin Local que la creó
  plan: 'basico' | 'premium' | 'enterprise';
  createdAt: Date;
}

const EmpresaSchema: Schema = new Schema({
  nombre: { type: String, required: true },
  rut: { type: String, required: true, unique: true },
  admin_id: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
  plan: { type: String, enum: ['basico', 'premium', 'enterprise'], default: 'basico' }
}, { timestamps: true });

export default mongoose.model<IEmpresa>('Empresa', EmpresaSchema);
