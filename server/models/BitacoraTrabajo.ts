import mongoose, { Schema, Document } from 'mongoose';

export interface IBitacoraTrabajo extends Document {
  condominio_id: mongoose.Types.ObjectId;
  emisor_id: mongoose.Types.ObjectId; // Admin
  receptor_id: mongoose.Types.ObjectId; // Conserje
  titulo: string;
  descripcion: string;
  tipo: 'mantenimiento' | 'novedad' | 'urgencia';
  estado: 'pendiente' | 'en_progreso' | 'completada';
  fecha_inicio: Date;
  fecha_fin?: Date;
}

const BitacoraTrabajoSchema: Schema = new Schema({
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  emisor_id: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
  receptor_id: { type: Schema.Types.ObjectId, ref: 'Usuario' },
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  tipo: { type: String, enum: ['mantenimiento', 'novedad', 'urgencia'], default: 'novedad' },
  estado: { type: String, enum: ['pendiente', 'en_progreso', 'completada'], default: 'pendiente' },
  fecha_inicio: { type: Date, default: Date.now },
  fecha_fin: Date
});

export default mongoose.model<IBitacoraTrabajo>('BitacoraTrabajo', BitacoraTrabajoSchema);
