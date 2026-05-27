import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario';
import RolPermiso from '../models/RolPermiso';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const usuario = await Usuario.findOne({ email }).populate('condominio_id');
    if (!usuario) return res.status(401).json({ error: 'Credenciales inválidas' });

    const isMatch = await usuario.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: 'Credenciales inválidas' });

    const rolePerms = await RolPermiso.findOne({ nombre_rol: usuario.rol });
    
    const token = jwt.sign(
      { 
        id: usuario._id, 
        rol: usuario.rol, 
        condominio_id: usuario.condominio_id,
        empresa_id: usuario.empresa_id,
        permisos: rolePerms ? rolePerms.permisos : {}
      },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '8h' }
    );

    res.json({
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        condominio_id: usuario.condominio_id,
        empresa_id: usuario.empresa_id
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/profile', authMiddleware as any, async (req: AuthRequest, res) => {
  const { nombre, email, password } = req.body;
  const userId = req.user.id;

  try {
    const usuario = await Usuario.findById(userId);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    if (nombre) usuario.nombre = nombre;
    if (email) usuario.email = email;
    if (password) usuario.password_hash = password;

    await usuario.save();

    res.json({
      message: 'Perfil actualizado correctamente',
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        condominio_id: usuario.condominio_id,
        empresa_id: usuario.empresa_id
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
