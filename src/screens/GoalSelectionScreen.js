import { fetchFitnessGoals, fetchMuscleGroups } from '../api/api.js';

export class GoalSelectionScreen {
  constructor(appState, onStateChange) {
    this.appState = appState;
    this.onStateChange = onStateChange;
    this.goals = [];
    this.muscleGroups = [];
    this.loading = true;
    this.error = null;
    this.selectedGoalId = null;
    this.selectedMuscleGroupId = null;
  }

  async loadData() {
    try {
      this.goals = await fetchFitnessGoals();
      this.muscleGroups = await fetchMuscleGroups();
      this.loading = false;
    } catch (err) {
      this.error = 'Failed to load data. Please ensure the backend is running.';
      this.loading = false;
    }
  }

  render() {
    const container = document.createElement('div');
    container.className = 'screen goal-selection-screen';

    if (this.loading) {
      container.innerHTML = '<div class="loading">Loading...</div>';
      this.loadData().then(() => this.onStateChange());
      return container;
    }

    if (this.error) {
      container.innerHTML = `<div class="error">${this.error}</div>`;
      return container;
    }

    const content = document.createElement('div');
    content.className = 'selection-content';

    const header = document.createElement('div');
    header.className = 'header';
    header.innerHTML = '<h1>AI-Powered 3D Fitness Trainer</h1><p>Select your fitness goal and target muscle group</p>';
    content.appendChild(header);

    const goalSection = document.createElement('div');
    goalSection.className = 'section';
    const goalTitle = document.createElement('h2');
    goalTitle.textContent = 'Fitness Goal';
    goalSection.appendChild(goalTitle);

    const goalGrid = document.createElement('div');
    goalGrid.className = 'grid';
    this.goals.forEach(goal => {
      const btn = document.createElement('button');
      const isSelected = this.appState.selectedGoal && this.appState.selectedGoal.id === goal.id;
      btn.className = `grid-item ${isSelected ? 'selected' : ''}`;
      btn.textContent = goal.name;
      btn.addEventListener('click', () => {
        this.appState.setGoal(goal);
      });
      goalGrid.appendChild(btn);
    });
    goalSection.appendChild(goalGrid);
    content.appendChild(goalSection);

    const muscleSection = document.createElement('div');
    muscleSection.className = 'section';
    const muscleTitle = document.createElement('h2');
    muscleTitle.textContent = 'Target Muscle Group';
    muscleSection.appendChild(muscleTitle);

    const muscleGrid = document.createElement('div');
    muscleGrid.className = 'grid';
    this.muscleGroups.forEach(muscle => {
      const btn = document.createElement('button');
      const isSelected = this.appState.selectedMuscleGroup && this.appState.selectedMuscleGroup.id === muscle.id;
      btn.className = `grid-item ${isSelected ? 'selected' : ''}`;
      btn.textContent = muscle.name;
      btn.addEventListener('click', () => {
        this.appState.setMuscleGroup(muscle);
      });
      muscleGrid.appendChild(btn);
    });
    muscleSection.appendChild(muscleGrid);
    content.appendChild(muscleSection);

    const difficultySection = document.createElement('div');
    difficultySection.className = 'section';
    const difficultyTitle = document.createElement('h2');
    difficultyTitle.textContent = 'Difficulty Level';
    difficultySection.appendChild(difficultyTitle);

    const difficultyGrid = document.createElement('div');
    difficultyGrid.className = 'grid';
    ['Beginner', 'Intermediate', 'Advanced'].forEach(difficulty => {
      const btn = document.createElement('button');
      btn.className = `grid-item ${this.appState.selectedDifficulty === difficulty ? 'selected' : ''}`;
      btn.textContent = difficulty;
      btn.addEventListener('click', () => {
        this.appState.setDifficulty(difficulty);
        this.render(); // Re-render to show selection
      });
      difficultyGrid.appendChild(btn);
    });
    difficultySection.appendChild(difficultyGrid);
    content.appendChild(difficultySection);

    const startBtn = document.createElement('button');
    startBtn.className = 'primary-btn start-btn';
    startBtn.textContent = 'Start Workout';
    startBtn.disabled = !this.appState.selectedGoal || !this.appState.selectedMuscleGroup;
    startBtn.addEventListener('click', () => this.startWorkout());
    content.appendChild(startBtn);

    container.appendChild(content);
    return container;
  }

  async startWorkout() {
    if (!this.appState.selectedGoal || !this.appState.selectedMuscleGroup) {
      alert('Please select a goal and muscle group');
      return;
    }

    try {
      const workout = await fetch(`http://localhost:3000/api/workouts/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goalId: this.appState.selectedGoal.id,
          muscleGroupId: this.appState.selectedMuscleGroup.id,
          difficulty: this.appState.selectedDifficulty
        })
      }).then(r => r.json());

      this.appState.setWorkout(workout);
      this.onStateChange();
    } catch (err) {
      alert('Failed to generate workout');
    }
  }
}