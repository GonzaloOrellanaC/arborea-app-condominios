import mongoose, { Schema, Document } from 'mongoose';

export interface IRondaGuardia extends Document {
  condominio_id: mongoose.Types.ObjectId;
  usuario_id: mongoose.Types.ObjectId; // Conserje/Vigilante
  puntos_nfc: {
    tag_id: string;
    timestamp: Date;
    gps: {
      lat: number;
      lng: number;
    };
  }[];
  finalizada: boolean;
}

const RondaGuardiaSchema: Schema = new Schema({
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  usuario_id: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
  puntos_nfc: [{
    tag_id: String,
    timestamp: { type: Date, default: Date.now },
    gps: {
      lat: Number,
      lng: Number
    }
  }],
  finalizada: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model<IRondaGuardia>('RondaGuardia', RondaGuardiaSchema);
