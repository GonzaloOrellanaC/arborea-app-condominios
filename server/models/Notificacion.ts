import mongoose, { Document } from 'mongoose';

export interface INotificacion extends Document {
  usuario_id: mongoose.Types.ObjectId;
  titulo: string;
  mensaje: string;
  tipo: 'critical' | 'info' | 'success' | 'warning';
  leido: boolean;
  condominio_id?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const NotificacionSchema = new mongoose.Schema({
  usuario_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  titulo: {
    type: String,
    required: true
  },
  mensaje: {
    type: String,
    required: true
  },
  tipo: {
    type: String,
    enum: ['critical', 'info', 'success', 'warning'],
    default: 'info'
  },
  leido: {
    type: Boolean,
    default: false
  },
  condominio_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Condominio'
  }
}, { timestamps: true });

const Notificacion = mongoose.models.Notificacion || mongoose.model<INotificacion>('Notificacion', NotificacionSchema);
export default Notificacion;
