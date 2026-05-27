import mongoose, { Schema, Document } from 'mongoose';

export interface ITicket extends Document {
  asunto: string;
  descripcion: string;
  emisor_id: mongoose.Types.ObjectId;
  receptor_id?: mongoose.Types.ObjectId; // Si es null, va a Super Admin
  tipo: 'soporte_tecnico' | 'administrativo' | 'mantenimiento' | 'otro';
  prioridad: 'baja' | 'media' | 'alta' | 'critica';
  estado: 'abierto' | 'en_progreso' | 'resuelto' | 'cerrado';
  condominio_id?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const TicketSchema: Schema = new Schema({
  asunto: { type: String, required: true },
  descripcion: { type: String, required: true },
  emisor_id: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
  receptor_id: { type: Schema.Types.ObjectId, ref: 'Usuario' },
  tipo: { type: String, enum: ['soporte_tecnico', 'administrativo', 'mantenimiento', 'otro'], default: 'soporte_tecnico' },
  prioridad: { type: String, enum: ['baja', 'media', 'alta', 'critica'], default: 'media' },
  estado: { type: String, enum: ['abierto', 'en_progreso', 'resuelto', 'cerrado'], default: 'abierto' },
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio' }
}, { timestamps: true });

export default mongoose.model<ITicket>('Ticket', TicketSchema);
