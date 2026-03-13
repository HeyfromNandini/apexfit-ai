const API_BASE = process.env.VITE_API_URL || 'http://localhost:3000';

export async function fetchFitnessGoals() {
  const response = await fetch(`${API_BASE}/api/workouts/goals`);
  return response.json();
}

export async function fetchMuscleGroups() {
  const response = await fetch(`${API_BASE}/api/workouts/muscle-groups`);
  return response.json();
}

export async function generateWorkout(goalId, muscleGroupId, difficulty) {
  const response = await fetch(`${API_BASE}/api/workouts/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ goalId, muscleGroupId, difficulty })
  });
  return response.json();
}