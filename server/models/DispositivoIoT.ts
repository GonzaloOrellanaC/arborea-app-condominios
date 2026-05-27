import mongoose, { Schema, Document } from 'mongoose';

export interface IDispositivoIoT extends Document {
  condominio_id: mongoose.Types.ObjectId;
  nombre: string;
  mac_address: string;
  ip_local: string;
  token_auth_hash: string; // SHA256 del API Key M2M
  estado: 'online' | 'offline';
  ultimo_heartbeat: Date;
}

const DispositivoIoTSchema: Schema = new Schema({
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  nombre: { type: String, required: true },
  mac_address: { type: String, required: true, unique: true },
  ip_local: { type: String },
  token_auth_hash: { type: String, required: true },
  estado: { type: String, enum: ['online', 'offline'], default: 'offline' },
  ultimo_heartbeat: { type: Date }
});

export default mongoose.model<IDispositivoIoT>('DispositivoIoT', DispositivoIoTSchema);
