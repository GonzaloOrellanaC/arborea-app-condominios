import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import dns from 'dns';

// Load models
import './server/models/Condominio';
import './server/models/Usuario';
import './server/models/RolPermiso';
import './server/models/Unidad';
import './server/models/DispositivoIoT';
import './server/models/PaseQR';
import './server/models/Transaccion';
import './server/models/BitacoraAcceso';
import './server/models/BitacoraTrabajo';
import './server/models/RondaGuardia';
import './server/models/Reserva';
import './server/models/Notificacion';

// Routes
import authRoutes from './server/routes/authRoutes';
import adminRoutes from './server/routes/adminRoutes';
import residentRoutes from './server/routes/residentRoutes';
import iotRoutes from './server/routes/iotRoutes';
import notificationRoutes from './server/routes/notificationRoutes';
import { getMongoUri } from './server/utils/mongo';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
  }
});

import { setIo } from './server/utils/notify';
setIo(io);

const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Database connection
import { seed } from './server/seed';
const mongoUri = getMongoUri();
dns.setServers(['8.8.8.8', '8.8.4.4']); // Fuerza a Node.js a usar el DNS de Google

mongoose.connect(mongoUri)
  .then(async () => {
    console.log('✅ MongoDB conectado');
    await seed(true); // Auto-seed if empty
  })
  .catch(err => {
    console.error(`⚠️ Aviso: MongoDB no se pudo conectar (${err.message}).`);
    console.log('💡 Tip: Para persistencia real, configure una base de datos externa o use Firebase.');
    console.log('🚀 El entorno MVP continuará funcionando en modo limitado...');
  });

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/resident', residentRoutes);
app.use('/api/v1/iot', iotRoutes);
app.use('/api/v1/notifications', notificationRoutes);

// Socket.io for IoT and Notifications
io.on('connection', (socket) => {
  console.log('🔌 Nuevo cliente conectado:', socket.id);

  socket.on('user:join', (userId) => {
    if (userId) {
      socket.join(`user:${userId}`);
      console.log(`👤 Usuario unido a su sala: user:${userId}`);
    }
  });

  socket.on('iot:heartbeat', (data) => {
    // data: { mac_address, status, ip_local }
    console.log('💓 Heartbeat IoT:', data.mac_address);
    // Update device status in DB if needed
  });

  socket.on('iot:qr_read', async (data) => {
    // data: { mac_address, qr_token, timestamp }
    console.log('🔍 QR leído por dispositivo:', data.mac_address);
    
    // Logic: Validate QR, Open Gate, Log access, Notify resident
    // This would typically involve looking up PaseQR and calling a service
    
    // Simulating response
    socket.emit('iot:command', { action: 'open_gate', duration: 3000 });
  });

  socket.on('disconnect', () => {
    console.log('🔌 Cliente desconectado');
  });
});

// Vite Integration
async function startVite() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(process.cwd(), 'dist/index.html'));
    });
  }
}

startVite();

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor Arborea corriendo en http://localhost:${PORT}`);
});
