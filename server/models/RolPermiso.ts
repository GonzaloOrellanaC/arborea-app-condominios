import mongoose, { Schema, Document } from 'mongoose';

export interface IPermiso {
  lectura: boolean;
  escritura: boolean;
  eliminacion: boolean;
}

export interface IRolPermiso extends Document {
  nombre_rol: string; // Llave String única (ej: 'admin_local', 'residente')
  permisos: Map<string, IPermiso>; // Key: Recurso (ej: 'unidades', 'gastos_comunes')
}

const RolPermisoSchema: Schema = new Schema({
  nombre_rol: { type: String, required: true, unique: true },
  permisos: { type: Map, of: Object }
});

export default mongoose.model<IRolPermiso>('RolPermiso', RolPermisoSchema);
