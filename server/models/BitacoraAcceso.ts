import mongoose, { Schema, Document } from 'mongoose';

export interface IBitacoraAcceso extends Document {
  condominio_id: mongoose.Types.ObjectId;
  dispositivo_id?: mongoose.Types.ObjectId;
  tipo_acceso: 'peatonal' | 'vehicular';
  identificador_sujeto: string; // Nombre o Email o Patente
  metodo: 'qr' | 'manual' | 'nfc' | 'remoto';
  timestamp: Date;
  imagen_url?: string;
  novedad?: string;
}

const BitacoraAccesoSchema: Schema = new Schema({
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  dispositivo_id: { type: Schema.Types.ObjectId, ref: 'DispositivoIoT' },
  tipo_acceso: { type: String, required: true },
  identificador_sujeto: { type: String, required: true },
  metodo: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  imagen_url: String,
  novedad: String
});

// Alta velocidad: índice por tiempo
BitacoraAccesoSchema.index({ timestamp: -1 });

export default mongoose.model<IBitacoraAcceso>('BitacoraAcceso', BitacoraAccesoSchema);
