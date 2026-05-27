export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: 'super_admin' | 'admin_local' | 'residente' | 'conserje';
  condominio_id?: string;
}

export interface Condominio {
  id: string;
  nombre: string;
  direccion: string;
}

export interface Unidad {
  id: string;
  numero: string;
  alicuota: number;
  propietario_nombre: string;
}

export interface Transaccion {
  id: string;
  monto: number;
  tipo: string;
  estado: string;
  fecha: string;
}
