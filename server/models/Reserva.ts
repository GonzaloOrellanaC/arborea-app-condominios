import mongoose, { Schema, Document } from 'mongoose';

export interface IReserva extends Document {
  condominio_id: mongoose.Types.ObjectId;
  usuario_id: mongoose.Types.ObjectId;
  espacio_id: string; // Ej: 'quincho_1'
  fecha: Date; // Solo fecha
  hora_inicio: number; // Ej: 14 (para las 14:00)
  hora_fin: number;
  monto_cobrado: number;
  estado: 'confirmada' | 'cancelada';
}

const ReservaSchema: Schema = new Schema({
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  usuario_id: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
  espacio_id: { type: String, required: true },
  fecha: { type: Date, required: true },
  hora_inicio: { type: Number, required: true },
  hora_fin: { type: Number, required: true },
  monto_cobrado: { type: Number, default: 0 },
  estado: { type: String, enum: ['confirmada', 'cancelada'], default: 'confirmada' }
});

// Índice compuesto para evitar colisiones
ReservaSchema.index({ condominio_id: 1, espacio_id: 1, fecha: 1, hora_inicio: 1 }, { unique: true });

export default mongoose.model<IReserva>('Reserva', ReservaSchema);
