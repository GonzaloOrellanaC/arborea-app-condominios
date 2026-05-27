import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IArrendatarioSubRole {
  fecha_inicio: Date;
  fecha_vencimiento: Date;
  contrato_url?: string;
}

export interface IUsuario extends Document {
  nombre: string;
  email: string;
  password_hash: string;
  rol: string;
  condominio_id: mongoose.Types.ObjectId;
  empresa_id?: mongoose.Types.ObjectId; // Para Admin Local
  creado_por?: mongoose.Types.ObjectId; // Tracking para arrendatarios creados por propietarios
  perfil: {
    telefono: string;
    telegram_chat_id?: string;
  };
  sub_rol_arrendatario?: IArrendatarioSubRole;
  comparePassword: (password: string) => Promise<boolean>;
}

const UsuarioSchema: Schema = new Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  rol: { type: String, required: true }, // RBAC Key
  condominio_id: { type: Schema.Types.ObjectId, ref: 'Condominio', required: true },
  empresa_id: { type: Schema.Types.ObjectId, ref: 'Empresa' },
  creado_por: { type: Schema.Types.ObjectId, ref: 'Usuario' },
  perfil: {
    telefono: { type: String, required: true },
    telegram_chat_id: { type: String }
  },
  sub_rol_arrendatario: {
    fecha_inicio: Date,
    fecha_vencimiento: Date,
    contrato_url: String
  }
}, { timestamps: true });

UsuarioSchema.pre('save', async function() {
  const usuario = this as any;
  if (!usuario.isModified('password_hash')) return;
  try {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(usuario.password_hash, salt);
    usuario.password_hash = hash;
  } catch (err: any) {
    throw err;
  }
});

UsuarioSchema.methods.comparePassword = async function(password: string): Promise<boolean> {
  return bcrypt.compare(password, this.password_hash);
};

export default mongoose.model<IUsuario>('Usuario', UsuarioSchema);
