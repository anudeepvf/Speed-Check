import express from 'express';
import cors from 'cors';
import router from './routes';

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend dev server (usually localhost:5173)
app.use(cors({
  origin: '*', // Allow all in dev, but can lock down to specific origins if required
  exposedHeaders: ['Content-Length', 'Content-Disposition']
}));

app.use(express.json());

// Main testing routes
app.use('/api', router);

// Health check / general check
app.get('/', (req, res) => {
  res.json({ message: 'SpeedCheck API is running' });
});

app.listen(PORT, () => {
  console.log(`[SpeedCheck Backend] Listening on http://localhost:${PORT}`);
});
