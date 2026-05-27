import express from 'express';
import Notificacion, { INotificacion } from '../models/Notificacion';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';
import mongoose from 'mongoose';

const router = express.Router();

// Get user notifications
router.get('/', authMiddleware as any, async (req: AuthRequest, res) => {
  try {
    const notifications = await (Notificacion as any).find({ 
      usuario_id: new mongoose.Types.ObjectId(req.user.id)
    }).sort({ createdAt: -1 }).limit(50);
    
    res.json(notifications);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Mark all as read
router.put('/read-all', authMiddleware as any, async (req: AuthRequest, res) => {
  try {
    await (Notificacion as any).updateMany(
      { usuario_id: new mongoose.Types.ObjectId(req.user.id), leido: false },
      { $set: { leido: true } }
    );
    res.json({ message: 'Todas las notificaciones marcadas como leídas' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Mark one as read
router.put('/:id/read', authMiddleware as any, async (req: AuthRequest, res) => {
  try {
    const notification = await (Notificacion as any).findOneAndUpdate(
      { _id: new mongoose.Types.ObjectId(req.params.id), usuario_id: new mongoose.Types.ObjectId(req.user.id) },
      { $set: { leido: true } },
      { new: true }
    );
    if (!notification) return res.status(404).json({ error: 'Notificación no encontrada' });
    res.json(notification);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
