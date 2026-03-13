import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeDatabase } from './database.js';
import { workoutRoutes } from './routes/workouts.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

initializeDatabase();

app.use('/api/workouts', workoutRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Fitness Trainer API is running' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Fitness Trainer API listening on port ${PORT}`);
});