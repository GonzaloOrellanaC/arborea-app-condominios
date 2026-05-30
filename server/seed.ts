import mongoose from 'mongoose';
import Condominio from './models/Condominio';
import Usuario from './models/Usuario';
import Unidad from './models/Unidad';
import RolPermiso from './models/RolPermiso';
import Transaccion from './models/Transaccion';
import Empresa from './models/Empresa';
import Ticket from './models/Ticket';
import PaseQR from './models/PaseQR';
import Notificacion from './models/Notificacion';
import Reserva from './models/Reserva';
import dotenv from 'dotenv';
import { getMongoUri } from './utils/mongo';

dotenv.config();

const SEED_PASSWORD = 'test1234';

export async function seed(isAuto = false) {
  try {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(getMongoUri());
    }

    console.log('🌱 Iniciando Carga de Datos Arborea v2...');

    // 1. Limpiar Colecciones
    await Promise.all([
      Condominio.deleteMany({}),
      Usuario.deleteMany({}),
      Unidad.deleteMany({}),
      RolPermiso.deleteMany({}),
      Transaccion.deleteMany({}),
      Empresa.deleteMany({}),
      PaseQR.deleteMany({}),
      Notificacion.deleteMany({}),
      Ticket.deleteMany({}),
      Reserva.deleteMany({})
    ]);

    // 2. Crear Roles y Permisos
    const roles = [
      { nombre_rol: 'super_admin', permisos: new Map([['saas', { lectura: true, escritura: true, eliminacion: true }]]) },
      { nombre_rol: 'admin_local', permisos: new Map([['condominio', { lectura: true, escritura: true, eliminacion: false }]]) },
      { nombre_rol: 'residente', permisos: new Map([['unidad', { lectura: true, escritura: false, eliminacion: false }]]) },
      { nombre_rol: 'conserje', permisos: new Map([['conserjeria', { lectura: true, escritura: true, eliminacion: false }]]) }
    ];
    await RolPermiso.insertMany(roles);

    // 3. Crear Admin Local y su Empresa
    const adminLocal = await new Usuario({
      nombre: 'Carlos Gestion',
      email: 'admin@arborea.cl',
      password_hash: SEED_PASSWORD,
      rol: 'admin_local',
      condominio_id: new mongoose.Types.ObjectId(), // Dummy until condominio is created
      perfil: { telefono: '+56911111111' }
    }).save();

    const empresaPro = await new Empresa({
      nombre: 'Gestión Inmobiliaria Pro SPA',
      rut: '76.123.456-7',
      admin_id: adminLocal._id,
      plan: 'premium'
    }).save();

    adminLocal.empresa_id = empresaPro._id;
    await adminLocal.save();

    console.log('🏢 Empresa y Administrador Local creados.');

    // 4. Crear Condominios vinculados a la Empresa
    const condominioCasas = await new Condominio({
      nombre: 'Habitacional Las Rosas',
      direccion: 'Sector Las Rosas 450, Peñalolén',
      comuna: 'peñalolen',
      empresa_id: empresaPro._id,
      modulos_autorizados: ['qr', 'amenities', 'pagos'],
      espacios_comunes: [
        { nombre: 'Club House', costo_reserva: 20000, capacidad_max: 30 },
        { nombre: 'Cancha de Pádel', costo_reserva: 12000, capacidad_max: 4 }
      ],
      iot_secret: 'secret_casas_seed'
    }).save();

    const condominioDeptos = await new Condominio({
      nombre: 'Edificio Los Alerces',
      direccion: 'Avenida Providencia 1200',
      comuna: 'providencia',
      empresa_id: empresaPro._id,
      modulos_autorizados: ['qr', 'amenities', 'pagos', 'conserjeria'],
      espacios_comunes: [
        { nombre: 'Sala Gourmet', costo_reserva: 35000, capacidad_max: 40 },
        { nombre: 'Piscina Panorámica', costo_reserva: 0, capacidad_max: 20 }
      ],
      iot_secret: 'secret_deptos_seed'
    }).save();

    const condominioProvidencia2 = await new Condominio({
      nombre: 'Edificio San Ricardo',
      direccion: 'Ricardo Lyon 456',
      comuna: 'providencia',
      empresa_id: empresaPro._id,
      modulos_autorizados: ['qr'],
      espacios_comunes: [],
      iot_secret: 'secret_ricardo_seed'
    }).save();

    const condominioLasCondes = await new Condominio({
      nombre: 'Parque Manquehue',
      direccion: 'Manquehue Sur 800',
      comuna: 'las_condes',
      empresa_id: empresaPro._id,
      modulos_autorizados: ['qr', 'iot'],
      espacios_comunes: [],
      iot_secret: 'secret_manquehue_seed'
    }).save();

    const condominioNunoa = await new Condominio({
      nombre: 'Plaza Ñuñoa Life',
      direccion: 'Jorge Washington 123',
      comuna: 'nuñoa',
      empresa_id: empresaPro._id,
      modulos_autorizados: ['qr'],
      espacios_comunes: [],
      iot_secret: 'secret_nunoa_seed'
    }).save();

    // Actualizar condominio_id del admin
    adminLocal.condominio_id = condominioCasas._id;
    await adminLocal.save();

    console.log('🏙️ Condominios vinculados a Empresa.');

    // 5. Crear Super Admin
    await new Usuario({
      nombre: 'Control Maestro Arborea',
      email: 'super@arborea.cl',
      password_hash: SEED_PASSWORD,
      rol: 'super_admin',
      condominio_id: condominioCasas._id,
      perfil: { telefono: '+56900000000' }
    }).save();

    await new Usuario({
      nombre: 'Don Juan Conserje',
      email: 'conserje@arborea.cl',
      password_hash: SEED_PASSWORD,
      rol: 'conserje',
      condominio_id: condominioCasas._id,
      perfil: { telefono: '+56988887777' }
    }).save();

    // 6. Propietarios y Arrendatarios
    const propietarios = [];
    for (let i = 1; i <= 10; i++) {
        const p = await new Usuario({
          nombre: `Vecino Propietario ${i}`,
          email: `prop${i}@gmail.com`,
          password_hash: SEED_PASSWORD,
          rol: 'residente',
          condominio_id: i <= 5 ? condominioCasas._id : condominioDeptos._id,
          perfil: { telefono: `+569555555${i}` }
        }).save();
        propietarios.push(p);
    }

    const arrendatarios = [];
    for (let i = 1; i <= 5; i++) {
        const propEncargado = propietarios[i-1]; // El propietario 1 crea al arrendatario 1, etc.
        const a = await new Usuario({
          nombre: `Inquilino Feliz ${i}`,
          email: `arren${i}@gmail.com`,
          password_hash: SEED_PASSWORD,
          rol: 'residente',
          condominio_id: propEncargado.condominio_id,
          creado_por: propEncargado._id,
          perfil: { telefono: `+569666666${i}` },
          sub_rol_arrendatario: {
              fecha_inicio: new Date(),
              fecha_vencimiento: new Date(Date.now() + 31536000000)
          }
        }).save();
        arrendatarios.push(a);
    }

    // 7. Unidades
    for (let i = 1; i <= 20; i++) {
      const idx = Math.floor((i-1)/2); // Distribuir propietarios
      const unidad = await new Unidad({
        numero: `${100 + i}`,
        condominio_id: condominioCasas._id,
        alicuota: 0.05,
        propietario_actual: propietarios[idx]._id,
        arrendatario_actual: i <= 5 ? arrendatarios[i-1]._id : null
      }).save();

      await new Transaccion({
        condominio_id: condominioCasas._id,
        unidad_id: unidad._id,
        usuario_id: unidad.arrendatario_actual || unidad.propietario_actual,
        monto: 165000, tipo: 'gasto_comun', estado: 'pendiente',
        metodo: 'webpay',
        external_id: `tx_casas_${i}`, periodo: '2026-05'
      }).save();
    }

    for (let i = 1; i <= 50; i++) {
        const unidad = await new Unidad({
          numero: `${2000 + i}`,
          bloque_torre: 'Torre B',
          condominio_id: condominioDeptos._id,
          alicuota: 0.02,
          propietario_actual: propietarios[5 + Math.floor((i-1)/10)]._id
        }).save();

        await new Transaccion({
          condominio_id: condominioDeptos._id,
          unidad_id: unidad._id,
          usuario_id: unidad.propietario_actual,
          monto: 95000, tipo: 'gasto_comun', estado: 'pendiente',
          metodo: 'transferencia',
          external_id: `tx_deptos_${i}`, periodo: '2026-05'
        }).save();
    }

    // 8. Tickets de Ejemplo
    console.log('🎫 Generando tickets de soporte...');
    await new Ticket({
       asunto: 'Error en visualización de cobros',
       descripcion: 'No puedo ver el PDF del gasto común de mayo.',
       emisor_id: adminLocal._id,
       tipo: 'soporte_tecnico',
       prioridad: 'alta',
       estado: 'abierto'
    }).save();

    await new Ticket({
       asunto: 'Fuga de agua en pasillo piso 4',
       descripcion: 'Hay una filtración importante cerca del ascensor B.',
       emisor_id: propietarios[6]._id,
       receptor_id: adminLocal._id,
       condominio_id: condominioDeptos._id,
       tipo: 'mantenimiento',
       prioridad: 'critica',
       estado: 'en_progreso'
    }).save();

    console.log('✅ Seeding completado con éxito.');

    // Specific data for prop1@gmail.com
    const residente1 = propietarios[0];

    await new PaseQR({
      condominio_id: residente1.condominio_id,
      residente_id: residente1._id,
      invitado_nombre: 'Andrés Bello',
      token_firmado: 'token_dummy_1',
      vigencia_inicio: new Date(),
      vigencia_fin: new Date(Date.now() + 86400000),
      tipo: 'invitado',
      via_vehiculo: true
    }).save();

    await new PaseQR({
      condominio_id: residente1.condominio_id,
      residente_id: residente1._id,
      invitado_nombre: 'Rappi - Pizza',
      token_firmado: 'token_dummy_2',
      vigencia_inicio: new Date(),
      vigencia_fin: new Date(Date.now() + 3600000),
      tipo: 'delivery',
      metadata: { app_delivery: 'rappi' }
    }).save();

    await new Notificacion({
      usuario_id: residente1._id,
      titulo: 'Gasto Común Generado',
      mensaje: 'Su gasto común de Mayo ya está disponible para pago.',
      tipo: 'info',
      condominio_id: residente1.condominio_id
    }).save();

    if (!isAuto) process.exit(0);

  } catch (err) {
    console.error('❌ Error en Seeding:', err);
    if (!isAuto) process.exit(1);
  }
}

// Execute if run directly
if (process.argv[1]?.includes('seed.ts')) {
  seed();
}
