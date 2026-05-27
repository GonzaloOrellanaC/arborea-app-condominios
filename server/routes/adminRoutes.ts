import express from 'express';
import Condominio from '../models/Condominio';
import Unidad from '../models/Unidad';
import Transaccion from '../models/Transaccion';
import Usuario from '../models/Usuario';
import DispositivoIoT from '../models/DispositivoIoT';
import Ticket from '../models/Ticket';
import Empresa from '../models/Empresa';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

const router = express.Router();

router.use(authMiddleware);

// Get All Empresas (Clients) for Super Admin
router.get('/super/empresas', async (req: AuthRequest, res) => {
  if (req.user.rol !== 'super_admin') return res.status(403).json({ error: 'Prohibido' });
  try {
    const empresas = await Empresa.find().populate('admin_id', 'nombre email');
    res.json(empresas);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get Dashboard Stats for SuperAdmin
router.get('/super/stats', async (req: AuthRequest, res) => {
  if (req.user.rol !== 'super_admin') return res.status(403).json({ error: 'Prohibido' });
  
  try {
    const condominiosCount = await Condominio.countDocuments();
    const empresasCount = await Empresa.countDocuments();
    const usuariosCount = await Usuario.countDocuments();
    const dispositivosCount = await DispositivoIoT.countDocuments();
    const ticketsCount = await Ticket.countDocuments({ receptor_id: null }); // Soporte Global
    const alertsCount = await Ticket.countDocuments({ prioridad: 'critica' });
    const transacciones = await Transaccion.find({ tipo: 'gasto_comun' });
    const mrr = transacciones.reduce((acc, curr) => acc + curr.monto, 0);
    
    res.json({
      mrr: `$ ${mrr.toLocaleString('es-CL')}`,
      clientes: empresasCount,
      condominios: condominiosCount,
      usuarios: usuariosCount,
      dispositivos: dispositivosCount,
      tickets: ticketsCount,
      alertas: alertsCount
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get Tickets for SuperAdmin
router.get('/super/tickets', async (req: AuthRequest, res) => {
  if (req.user.rol !== 'super_admin') return res.status(403).json({ error: 'Prohibido' });
  try {
    const tickets = await Ticket.find({ receptor_id: null }).populate('emisor_id', 'nombre email rol').populate('condominio_id', 'nombre comuna');
    res.json(tickets);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get Users for current Empresa (Admin Local)
router.get('/local/usuarios', async (req: AuthRequest, res) => {
  try {
    const empresa_id = req.user.empresa_id;
    if (!empresa_id) {
      console.log('⚠️ Requerido empresa_id en token para listado local');
      return res.status(400).json({ error: 'Usuario no asociado a una empresa.' });
    }
    
    // Find all condominios of this company
    const condominios = await Condominio.find({ empresa_id }).distinct('_id');
    
    // Find users:
    // 1. Users whose condominio_id is in the company's condominios
    // 2. Users directly associated with the empresa_id
    const usuarios = await Usuario.find({ 
      $or: [
        { condominio_id: { $in: condominios } },
        { empresa_id: empresa_id }
      ]
    }).populate('condominio_id', 'nombre comuna');
    
    res.json(usuarios);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get IoT Devices for current Empresa (Admin Local)
router.get('/local/dispositivos', async (req: AuthRequest, res) => {
  try {
    const empresa_id = req.user.empresa_id;
    if (!empresa_id) return res.status(400).json({ error: 'Usuario no asociado a una empresa.' });
    
    const condominios = await Condominio.find({ empresa_id }).distinct('_id');
    const dispositivos = await DispositivoIoT.find({ condominio_id: { $in: condominios } }).populate('condominio_id', 'nombre comuna');
    res.json(dispositivos);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get Condominios for current Empresa (Admin Local)
router.get('/local/condominios', async (req: AuthRequest, res) => {
  try {
    const empresa_id = req.user.empresa_id;
    if (!empresa_id) return res.status(400).json({ error: 'Usuario no asociado a una empresa.' });
    
    const condominios = await Condominio.find({ empresa_id }).lean();
    const condominiosWithCounts = await Promise.all(condominios.map(async (condo) => {
      const userCount = await Usuario.countDocuments({ condominio_id: condo._id });
      return { ...condo, userCount };
    }));
    res.json(condominiosWithCounts);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Update current active condominio context for Admin
router.post('/local/switch-condominio', async (req: AuthRequest, res) => {
  const { condominio_id } = req.body;
  try {
    const usuario = await Usuario.findById(req.user.id);
    if (!usuario) return res.status(404).json({ error: 'Not found' });
    
    // Validate the condominio belongs to the user's empresa
    const cond = await Condominio.findOne({ _id: condominio_id, empresa_id: req.user.empresa_id });
    if (!cond) return res.status(403).json({ error: 'Condominio no pertenece a su empresa' });

    usuario.condominio_id = condominio_id;
    await usuario.save();

    res.json({ message: 'Contexto cambiado', usuario });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get Units for Admin Local
router.get('/local/unidades', async (req: AuthRequest, res) => {
  try {
    const unidades = await Unidad.find({ condominio_id: req.user.condominio_id }).populate('propietario_actual');
    res.json(unidades);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get Dashboard Stats for Admin Local
router.get('/local/stats', async (req: AuthRequest, res) => {
  try {
    const empresa_id = req.user.empresa_id;
    const condominiosCount = await Condominio.countDocuments({ empresa_id });
    const usuariosCount = await Usuario.countDocuments({ 
        condominio_id: { $in: await Condominio.find({ empresa_id }).distinct('_id') } 
    });
    const dispositivosCount = await DispositivoIoT.countDocuments({ 
        condominio_id: { $in: await Condominio.find({ empresa_id }).distinct('_id') } 
    });
    const ticketsCount = await Ticket.countDocuments({ condominio_id: req.user.condominio_id });

    res.json({
      condominios: condominiosCount,
      usuarios: usuariosCount,
      dispositivos: dispositivosCount,
      tickets: ticketsCount
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Tickets Local Admin
router.get('/local/tickets', async (req: AuthRequest, res) => {
  try {
    const tickets = await Ticket.find({ 
        $or: [
            { condominio_id: req.user.condominio_id },
            { emisor_id: req.user.id }
        ]
    }).populate('emisor_id', 'nombre email').populate('condominio_id', 'nombre comuna');
    res.json(tickets);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/local/tickets', async (req: AuthRequest, res) => {
    try {
      const ticket = new Ticket({
          ...req.body,
          emisor_id: req.user.id,
          condominio_id: req.user.condominio_id
      });
      await ticket.save();
      res.status(201).json(ticket);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
});

// Get All Users for Super Admin
router.get('/super/usuarios', async (req: AuthRequest, res) => {
  if (req.user.rol !== 'super_admin') return res.status(403).json({ error: 'Prohibido' });
  try {
    const usuarios = await Usuario.find().populate('condominio_id', 'nombre comuna');
    res.json(usuarios);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get All IoT Devices for Super Admin
router.get('/super/dispositivos', async (req: AuthRequest, res) => {
  if (req.user.rol !== 'super_admin') return res.status(403).json({ error: 'Prohibido' });
  try {
    const dispositivos = await DispositivoIoT.find().populate('condominio_id', 'nombre comuna');
    res.json(dispositivos);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get Condominios with user counts
router.get('/condominios', async (req: AuthRequest, res) => {
  try {
    const condominios = await Condominio.find().lean();
    const condominiosWithCounts = await Promise.all(condominios.map(async (condo) => {
      const userCount = await Usuario.countDocuments({ condominio_id: condo._id });
      return { ...condo, userCount };
    }));
    res.json(condominiosWithCounts);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get Single Condominio Detail
router.get('/condominios/:id', async (req: AuthRequest, res) => {
  try {
    const condominio = await Condominio.findById(req.params.id).populate('empresa_id', 'nombre admin_id').lean();
    if (!condominio) return res.status(404).json({ error: 'Condominio no encontrado' });
    
    // Authorization check: super_admin can see all, admin_local only their company's
    if (req.user.rol === 'admin_local') {
      if (condominio.empresa_id?._id.toString() !== req.user.empresa_id?.toString()) {
        return res.status(403).json({ error: 'No tiene permiso para ver esta comunidad' });
      }
    } else if (req.user.rol !== 'super_admin') {
      return res.status(403).json({ error: 'Prohibido' });
    }
    
    const userCount = await Usuario.countDocuments({ condominio_id: condominio._id });
    const iotCount = await DispositivoIoT.countDocuments({ condominio_id: condominio._id });
    const unitCount = await Unidad.countDocuments({ condominio_id: condominio._id });
    
    res.json({ ...condominio, userCount, iotCount, unitCount });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Multitenant onboarding
router.post('/condominios', async (req, res) => {
  try {
    const condominio = new Condominio(req.body);
    await condominio.save();
    res.status(201).json(condominio);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Carga de unidades
router.post('/unidades', async (req, res) => {
  try {
    const unidad = new Unidad(req.body);
    await unidad.save();
    res.status(201).json(unidad);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Prorrateo de gastos comunes
router.post('/gastos-comunes/prorratear', async (req, res) => {
  const { condominio_id, monto_total, periodo } = req.body;
  try {
    const unidades = await Unidad.find({ condominio_id });
    const transacciones = unidades.map(u => ({
      condominio_id,
      unidad_id: u._id,
      usuario_id: u.propietario_actual,
      monto: monto_total * u.alicuota,
      tipo: 'gasto_comun',
      metodo: u.pac_info?.habilitado ? 'pac' : 'webpay',
      periodo,
      estado: 'pendiente'
    }));

    const result = await Transaccion.insertMany(transacciones);
    res.json({ message: `Prorrateo generado para ${result.length} unidades`, transacciones: result });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
