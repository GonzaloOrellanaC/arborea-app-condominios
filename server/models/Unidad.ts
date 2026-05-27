import mongoose, { Schema, Document } from 'mongoose';

export interface IUnidad extends Document {
  numero: string;
  bloque_torre?: string;
  condominio_id: mongoose.Types.ObjectId;
  alicuota: number; // Porcentaje para prorrateo (ej: 0.05)
  propietario_actual: mongoose.Types.ObjectId;
  arrendatario_actual?: mongoose.Types.ObjectId;
  pac_info?: {
    token_pasarela: string;
    habilitado: boolean;
    ultima_actualizacion: Date;
  };
}

const UnidadSchema: Schema = new Schema({
  numero: { type: String, required: true },
  bloque_torre: { type: String },
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  alicuota: { type: Number, required: true },
  propietario_actual: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
  arrendatario_actual: { type: Schema.Types.ObjectId, ref: 'Usuario' },
  pac_info: {
    token_pasarela: String,
    habilitado: { type: Boolean, default: false },
    ultima_actualizacion: { type: Date, default: Date.now }
  }
});

export default mongoose.model<IUnidad>('Unidad', UnidadSchema);
