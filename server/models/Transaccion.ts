import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaccion extends Document {
  condominio_id: mongoose.Types.ObjectId;
  unidad_id: mongoose.Types.ObjectId;
  usuario_id: mongoose.Types.ObjectId;
  monto: number;
  tipo: 'gasto_comun' | 'reserva' | 'multa';
  metodo: 'webpay' | 'stripe' | 'pac' | 'transferencia' | 'efectivo';
  estado: 'pendiente' | 'completada' | 'fallida';
  external_id: string; // ID de pasarela
  periodo?: string; // Ej: 05-2026
}

const TransaccionSchema: Schema = new Schema({
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  unidad_id: { type: Schema.Types.ObjectId, ref: 'Unidad', required: true },
  usuario_id: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
  monto: { type: Number, required: true },
  tipo: { type: String, enum: ['gasto_comun', 'reserva', 'multa'], required: true },
  metodo: { type: String, enum: ['webpay', 'stripe', 'pac', 'transferencia', 'efectivo'], required: true },
  estado: { type: String, enum: ['pendiente', 'completada', 'fallida'], default: 'pendiente' },
  external_id: { type: String, unique: true },
  periodo: { type: String }
}, { timestamps: true });

export default mongoose.model<ITransaccion>('Transaccion', TransaccionSchema);
