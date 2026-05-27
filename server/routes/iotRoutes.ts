import express from 'express';
import RondaGuardia from '../models/RondaGuardia';

const router = express.Router();

router.post('/rondas', async (req, res) => {
  try {
    const { condominio_id, usuario_id, puntos_nfc } = req.body;
    const ronda = new RondaGuardia({
      condominio_id,
      usuario_id,
      puntos_nfc,
      finalizada: true
    });
    await ronda.save();
    res.status(201).json(ronda);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
