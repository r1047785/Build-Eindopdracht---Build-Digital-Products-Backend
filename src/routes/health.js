import { Router } from 'express';
import mongoose from 'mongoose';

const router = Router();

// GET /api/v1/health: draait de API, en is de databank verbonden?
router.get('/', (req, res) => {
  const isConnected = mongoose.connection.readyState === mongoose.STATES.connected;

  if (!isConnected) {
    return res.status(503).json({
      status: 'error',
      message: 'De databank is niet verbonden.',
      data: { database: 'disconnected' },
    });
  }

  res.json({ status: 'success', data: { database: 'connected' } });
});

export default router;
