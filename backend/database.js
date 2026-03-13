import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'database.db');
export const db = new Database(dbPath);

export function initializeDatabase() {
  db.pragma('journal_mode = WAL');

  const fitnessGoalsTable = db.prepare(`
    CREATE TABLE IF NOT EXISTS fitness_goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT
    )
  `);
  fitnessGoalsTable.run();

  const muscleGroupsTable = db.prepare(`
    CREATE TABLE IF NOT EXISTS muscle_groups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT
    )
  `);
  muscleGroupsTable.run();

  const exercisesTable = db.prepare(`
    CREATE TABLE IF NOT EXISTS exercises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      muscle_group_id INTEGER NOT NULL,
      difficulty TEXT NOT NULL,
      duration_seconds INTEGER,
      repetitions INTEGER,
      animation_key TEXT NOT NULL,
      FOREIGN KEY (muscle_group_id) REFERENCES muscle_groups(id)
    )
  `);
  exercisesTable.run();

  const exerciseGoalMappingTable = db.prepare(`
    CREATE TABLE IF NOT EXISTS exercise_goal_mapping (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      exercise_id INTEGER NOT NULL,
      fitness_goal_id INTEGER NOT NULL,
      FOREIGN KEY (exercise_id) REFERENCES exercises(id),
      FOREIGN KEY (fitness_goal_id) REFERENCES fitness_goals(id),
      UNIQUE(exercise_id, fitness_goal_id)
    )
  `);
  exerciseGoalMappingTable.run();

  seedDatabase();
}

function seedDatabase() {
  const db_inst = new Database(dbPath);

  const goalsCheck = db_inst.prepare('SELECT COUNT(*) as count FROM fitness_goals').get();
  if (goalsCheck.count === 0) {
    const fitnessGoals = [
      { name: 'Muscle Building', description: 'Build muscle mass and strength' },
      { name: 'Weight Loss', description: 'Burn calories and lose weight' },
      { name: 'Fat Burn', description: 'High intensity fat burning workouts' },
      { name: 'Strength Training', description: 'Build overall strength' },
      { name: 'Flexibility', description: 'Improve flexibility and mobility' },
      { name: 'Endurance', description: 'Build cardiovascular endurance' }
    ];

    const insertGoal = db_inst.prepare('INSERT INTO fitness_goals (name, description) VALUES (?, ?)');
    fitnessGoals.forEach(goal => insertGoal.run(goal.name, goal.description));
  }

  const muscleCheck = db_inst.prepare('SELECT COUNT(*) as count FROM muscle_groups').get();
  if (muscleCheck.count === 0) {
    const muscleGroups = [
      { name: 'Full Body', description: 'All major muscle groups' },
      { name: 'Abs', description: 'Abdominal muscles' },
      { name: 'Arms', description: 'Biceps, triceps, and forearms' },
      { name: 'Chest', description: 'Chest and pectorals' },
      { name: 'Back', description: 'Back and latissimus' },
      { name: 'Legs', description: 'Quadriceps, hamstrings, and glutes' },
      { name: 'Shoulders', description: 'Deltoids and upper back' },
      { name: 'Core', description: 'Core stability and abs' }
    ];

    const insertMuscle = db_inst.prepare('INSERT INTO muscle_groups (name, description) VALUES (?, ?)');
    muscleGroups.forEach(group => insertMuscle.run(group.name, group.description));
  }

  const exercisesCheck = db_inst.prepare('SELECT COUNT(*) as count FROM exercises').get();
  if (exercisesCheck.count === 0) {
    const exercises = [
      { name: 'Jumping Jacks', muscle_group: 'Full Body', difficulty: 'Beginner', duration: 30, reps: null, animation: 'jumping_jacks' },
      { name: 'Squats', muscle_group: 'Legs', difficulty: 'Beginner', duration: 30, reps: 15, animation: 'squats' },
      { name: 'Push-ups', muscle_group: 'Chest', difficulty: 'Intermediate', duration: null, reps: 10, animation: 'pushups' },
      { name: 'Lunges', muscle_group: 'Legs', difficulty: 'Intermediate', duration: null, reps: 10, animation: 'lunges' },
      { name: 'Mountain Climbers', muscle_group: 'Full Body', difficulty: 'Intermediate', duration: 30, reps: null, animation: 'mountain_climbers' },
      { name: 'Burpees', muscle_group: 'Full Body', difficulty: 'Advanced', duration: null, reps: 10, animation: 'burpees' },
      { name: 'Plank', muscle_group: 'Core', difficulty: 'Beginner', duration: 30, reps: null, animation: 'plank' },
      { name: 'Crunches', muscle_group: 'Abs', difficulty: 'Beginner', duration: null, reps: 15, animation: 'crunches' },
      { name: 'High Knees', muscle_group: 'Full Body', difficulty: 'Intermediate', duration: 30, reps: null, animation: 'high_knees' },
      { name: 'Dumbbell Rows', muscle_group: 'Back', difficulty: 'Intermediate', duration: null, reps: 12, animation: 'dumbbell_rows' },
      { name: 'Shoulder Press', muscle_group: 'Shoulders', difficulty: 'Intermediate', duration: null, reps: 12, animation: 'shoulder_press' },
      { name: 'Bicep Curls', muscle_group: 'Arms', difficulty: 'Beginner', duration: null, reps: 12, animation: 'bicep_curls' },
      { name: 'Tricep Dips', muscle_group: 'Arms', difficulty: 'Intermediate', duration: null, reps: 10, animation: 'tricep_dips' },
      { name: 'Leg Press', muscle_group: 'Legs', difficulty: 'Intermediate', duration: null, reps: 12, animation: 'leg_press' },
      { name: 'Yoga Flow', muscle_group: 'Core', difficulty: 'Beginner', duration: 60, reps: null, animation: 'yoga_flow' },
      { name: 'Running', muscle_group: 'Full Body', difficulty: 'Intermediate', duration: 60, reps: null, animation: 'running' },
      { name: 'Deadlifts', muscle_group: 'Back', difficulty: 'Advanced', duration: null, reps: 8, animation: 'deadlifts' },
      { name: 'Box Jumps', muscle_group: 'Legs', difficulty: 'Advanced', duration: null, reps: 8, animation: 'box_jumps' }
    ];

    const insertExercise = db_inst.prepare(`
      INSERT INTO exercises (name, description, muscle_group_id, difficulty, duration_seconds, repetitions, animation_key)
      VALUES (?, ?, (SELECT id FROM muscle_groups WHERE name = ?), ?, ?, ?, ?)
    `);

    exercises.forEach(ex => {
      insertExercise.run(ex.name, `${ex.name} exercise`, ex.muscle_group, ex.difficulty, ex.duration, ex.reps, ex.animation);
    });

    const goals = db_inst.prepare('SELECT id, name FROM fitness_goals').all();
    const muscleGroups = db_inst.prepare('SELECT id, name FROM muscle_groups').all();

    const exerciseGoalMap = [
      { exercise: 'Jumping Jacks', goals: ['Weight Loss', 'Fat Burn', 'Endurance'] },
      { exercise: 'Squats', goals: ['Muscle Building', 'Strength Training', 'Leg Endurance'] },
      { exercise: 'Push-ups', goals: ['Muscle Building', 'Strength Training'] },
      { exercise: 'Mountain Climbers', goals: ['Weight Loss', 'Fat Burn', 'Endurance'] },
      { exercise: 'Burpees', goals: ['Weight Loss', 'Fat Burn', 'Full Body Endurance'] },
      { exercise: 'Plank', goals: ['Core Strength', 'Muscle Building'] },
      { exercise: 'High Knees', goals: ['Weight Loss', 'Fat Burn', 'Endurance'] },
      { exercise: 'Yoga Flow', goals: ['Flexibility', 'Endurance'] },
      { exercise: 'Running', goals: ['Weight Loss', 'Fat Burn', 'Endurance'] }
    ];

    const insertMapping = db_inst.prepare(`
      INSERT OR IGNORE INTO exercise_goal_mapping (exercise_id, fitness_goal_id)
      VALUES ((SELECT id FROM exercises WHERE name = ?), (SELECT id FROM fitness_goals WHERE name = ?))
    `);

    exerciseGoalMap.forEach(mapping => {
      mapping.goals.forEach(goal => {
        insertMapping.run(mapping.exercise, goal);
      });
    });
  }

  db_inst.close();
}