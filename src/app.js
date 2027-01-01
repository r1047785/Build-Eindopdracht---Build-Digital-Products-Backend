import express from 'express';
import cors from 'cors';
import healthRouter from './routes/health.js';

// "https://a.be, https://b.be" wordt ['https://a.be', 'https://b.be'].
// Een / op het einde valt weg, want browsers sturen die nooit mee.
const allowedOrigins = (process.env.CLIENT_ORIGIN ?? '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

// Express herkent een foutafhandelaar aan de vier parameters, dus next moet blijven staan.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  // Fouten in de aanvraag zelf, zoals ongeldige of te grote JSON.
  if (err.status >= 400 && err.status < 500) {
    const message = err.status === 413 ? 'De aanvraag is te groot.' : 'De aanvraag is ongeldig.';
    return res.status(err.status).json({ status: 'fail', data: { message } });
  }

  // De details komen alleen in de logs, nooit in het antwoord.
  console.error(err);
  res.status(500).json({ status: 'error', message: 'Er ging iets mis op de server.' });
}

const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));

app.use('/api/v1/health', healthRouter);

// Deze twee staan bewust als laatste: pas als geen route past, is het een 404.
app.use((req, res) => {
  res.status(404).json({ status: 'fail', data: { message: 'Dit adres bestaat niet.' } });
});
app.use(errorHandler);

export default app;
