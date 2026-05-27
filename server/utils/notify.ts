import { Server } from 'socket.io';
import Notificacion from '../models/Notificacion';

let io: Server;

export const setIo = (socketIo: Server) => {
  io = socketIo;
};

export const createNotification = async (data: {
  usuario_id: string;
  titulo: string;
  mensaje: string;
  tipo?: 'critical' | 'info' | 'success' | 'warning';
  condominio_id?: string;
}) => {
  try {
    const notification = new Notificacion(data);
    await notification.save();
    
    if (io) {
      io.to(`user:${data.usuario_id}`).emit('notification:new', notification);
    }
    
    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
  }
};
