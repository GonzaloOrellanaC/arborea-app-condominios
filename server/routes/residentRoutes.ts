import express from 'express';
import PaseQR from '../models/PaseQR';
import Reserva from '../models/Reserva';
import Transaccion from '../models/Transaccion';
import Unidad from '../models/Unidad';
import crypto from 'crypto';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

const router = express.Router();

router.use(authMiddleware);

router.get('/dashboard', async (req: AuthRequest, res) => {
  try {
    const unidad = await Unidad.findOne({
      $or: [
        { propietario_actual: req.user.id },
        { arrendatario_actual: req.user.id }
      ]
    }).lean();

    if (!unidad) return res.status(404).json({ error: 'Unidad no encontrada' });

    const transacciones = await Transaccion.find({ unidad_id: unidad._id, estado: 'pendiente' }).lean();
    const saldo = transacciones.reduce((acc, curr) => acc + curr.monto, 0);

    res.json({
      unidad,
      saldo: `$ ${saldo.toLocaleString('es-CL')}`,
      pac_habilitado: unidad.pac_info?.habilitado || false,
      noticias: [
        { id: 1, titulo: 'Mantención de Piscina', extracto: 'A partir del lunes 21 comenzarán las labores de limpieza semestral...' }
      ]
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/invitaciones', async (req: AuthRequest, res) => {
  try {
    const pases = await PaseQR.find({ residente_id: req.user.id }).sort({ createdAt: -1 }).lean();
    res.json(pases);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/invitaciones', async (req: AuthRequest, res) => {
  try {
    const { tipo, nombre_invitado, via_vehiculo, fecha_expiracion, metadata } = req.body;
    
    // Generate a unique token
    const token = crypto.createHmac('sha256', process.env.JWT_SECRET || 'secret')
      .update(`${req.user.id}-${nombre_invitado}-${Date.now()}`)
      .digest('hex');

    const pase = new PaseQR({
      condominio_id: req.user.condominio_id,
      residente_id: req.user.id,
      invitado_nombre: nombre_invitado,
      token_firmado: token,
      vigencia_inicio: new Date(),
      vigencia_fin: new Date(fecha_expiracion),
      tipo,
      via_vehiculo,
      metadata
    });

    await pase.save();
    res.status(201).json(pase);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/pases-qr/generar', async (req, res) => {
  try {
    const { condominio_id, residente_id, invitado_nombre, vigencia_inicio, vigencia_fin } = req.body;
    
    // Firmar token simbióticamente
    const token = crypto.createHmac('sha256', process.env.JWT_SECRET || 'secret')
      .update(`${residente_id}-${invitado_nombre}-${Date.now()}`)
      .digest('hex');

    const pase = new PaseQR({
      condominio_id,
      residente_id,
      invitado_nombre,
      token_firmado: token,
      vigencia_inicio,
      vigencia_fin
    });

    await pase.save();
    res.status(201).json(pase);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/reservas', async (req, res) => {
  try {
    const reserva = new Reserva(req.body);
    await reserva.save();
    res.status(201).json(reserva);
  } catch (err: any) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'El espacio ya está reservado en este horario' });
    }
    res.status(400).json({ error: err.message });
  }
});

export default router;
