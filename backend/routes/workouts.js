import express from 'express';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getDb() {
  return new Database(path.join(__dirname, '../database.db'));
}

router.get('/goals', (req, res) => {
  const db = getDb();
  const goals = db.prepare('SELECT id, name, description FROM fitness_goals').all();
  db.close();
  res.json(goals);
});

router.get('/muscle-groups', (req, res) => {
  const db = getDb();
  const muscleGroups = db.prepare('SELECT id, name, description FROM muscle_groups').all();
  db.close();
  res.json(muscleGroups);
});

router.post('/generate', (req, res) => {
  const { goalId, muscleGroupId, difficulty } = req.body;

  if (!goalId || !muscleGroupId || !difficulty) {
    return res.status(400).json({ error: 'Missing required parameters: goalId, muscleGroupId, difficulty' });
  }

  const db = getDb();

  const exercises = db.prepare(`
    SELECT DISTINCT e.id, e.name, e.description, e.difficulty, e.duration_seconds, e.repetitions, e.animation_key
    FROM exercises e
    WHERE e.muscle_group_id = ? 
    AND e.difficulty <= ?
    LIMIT 5
  `).all(muscleGroupId, difficulty === 'Beginner' ? 'Beginner' : difficulty === 'Intermediate' ? 'Intermediate' : 'Advanced');

  if (exercises.length === 0) {
    db.close();
    return res.status(404).json({ error: 'No exercises found for the given criteria' });
  }

  db.close();

  res.json({
    workoutId: `workout_${Date.now()}`,
    exercises: exercises.map(ex => ({
      id: ex.id,
      name: ex.name,
      description: ex.description,
      difficulty: ex.difficulty,
      durationSeconds: ex.duration_seconds,
      repetitions: ex.repetitions,
      animationKey: ex.animation_key
    }))
  });
});

export { router as workoutRoutes };