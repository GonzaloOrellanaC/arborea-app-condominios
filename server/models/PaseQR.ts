import mongoose, { Schema, Document } from 'mongoose';

export interface IPaseQR extends Document {
  condominio_id: mongoose.Types.ObjectId;
  residente_id: mongoose.Types.ObjectId;
  invitado_nombre: string;
  token_firmado: string;
  vigencia_inicio: Date;
  vigencia_fin: Date;
  usado: boolean;
  tipo: string;
  via_vehiculo: boolean;
  metadata: any;
}

const PaseQRSchema: Schema = new Schema({
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  residente_id: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
  invitado_nombre: { type: String, required: true },
  token_firmado: { type: String, required: true, unique: true },
  vigencia_inicio: { type: Date, required: true },
  vigencia_fin: { type: Date, required: true },
  usado: { type: Boolean, default: false },
  tipo: { type: String, default: 'invitado' },
  via_vehiculo: { type: Boolean, default: false },
  metadata: { type: Schema.Types.Mixed, default: {} }
});

// TTL para eliminar automáticamente al expirar
PaseQRSchema.index({ vigencia_fin: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model<IPaseQR>('PaseQR', PaseQRSchema);
