import mongoose, { Schema, Document } from 'mongoose';

export interface IEspacioComun {
  nombre: string;
  costo_reserva: number;
  capacidad_max: number;
}

export interface ICondominio extends Document {
  nombre: string;
  direccion: string;
  comuna: string;
  empresa_id: mongoose.Types.ObjectId;
  espacios_comunes: IEspacioComun[];
  modulos_autorizados: string[];
  iot_secret: string;
  configuracion: any;
  createdAt: Date;
}

const CondominioSchema: Schema = new Schema({
  nombre: { type: String, required: true },
  direccion: { type: String, required: true },
  comuna: { type: String, required: true },
  empresa_id: { type: Schema.Types.ObjectId, ref: 'Empresa' },
  espacios_comunes: [{
    nombre: { type: String, required: true },
    costo_reserva: { type: Number, default: 0 },
    capacidad_max: { type: Number }
  }],
  modulos_autorizados: [{ type: String }],
  iot_secret: { type: String, required: true },
  configuracion: { type: Object, default: {} }
}, { timestamps: true });

export default mongoose.model<ICondominio>('Condominio', CondominioSchema);
