import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT || 3000;
const RETRY_DELAY_MS = 5000;

// Na een geslaagde verbinding herstelt Mongoose een onderbreking zelf.
// Alleen de eerste verbinding moeten we zelf opnieuw proberen.
async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI ontbreekt. De API draait zonder databank.');
    return;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('Verbonden met MongoDB.');
  } catch (err) {
    // Een foutmelding kan de URI met het wachtwoord bevatten, dus die verbergen we.
    const message = err.message.replace(/mongodb(\+srv)?:\/\/.*/gs, '[URI verborgen]');
    console.error(`Geen verbinding met MongoDB: ${message}`);
    setTimeout(connectToDatabase, RETRY_DELAY_MS);
  }
}

// De server start ook zonder databank, zodat /health de 503 kan tonen.
app.listen(PORT, (err) => {
  if (err) {
    console.error(`De server kan niet starten: ${err.message}`);
    process.exit(1);
  }
  console.log(`De API luistert op poort ${PORT}.`);
});
connectToDatabase();
