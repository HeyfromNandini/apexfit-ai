export class AppState {
  constructor() {
    this.selectedGoal = null;
    this.selectedMuscleGroup = null;
    this.selectedDifficulty = 'Beginner';
    this.currentWorkout = null;
    this.currentExerciseIndex = 0;
    this.workoutPaused = false;
    this.onStateChange = null;
  }

  setGoal(goal) {
    this.selectedGoal = goal;
    this.notifyChange();
  }

  setMuscleGroup(muscleGroup) {
    this.selectedMuscleGroup = muscleGroup;
    this.notifyChange();
  }

  setDifficulty(difficulty) {
    this.selectedDifficulty = difficulty;
    this.notifyChange();
  }

  setWorkout(workout) {
    this.currentWorkout = workout;
    this.currentExerciseIndex = 0;
    this.workoutPaused = false;
    this.notifyChange();
  }

  nextExercise() {
    if (this.currentWorkout && this.currentExerciseIndex < this.currentWorkout.exercises.length - 1) {
      this.currentExerciseIndex++;
      this.notifyChange();
      return true;
    }
    return false;
  }

  previousExercise() {
    if (this.currentExerciseIndex > 0) {
      this.currentExerciseIndex--;
      this.notifyChange();
      return true;
    }
    return false;
  }

  repeatExercise() {
    this.notifyChange();
  }

  togglePause() {
    this.workoutPaused = !this.workoutPaused;
    this.notifyChange();
  }

  resetWorkout() {
    this.selectedGoal = null;
    this.selectedMuscleGroup = null;
    this.selectedDifficulty = 'Beginner';
    this.currentWorkout = null;
    this.currentExerciseIndex = 0;
    this.workoutPaused = false;
    this.notifyChange();
  }

  getCurrentExercise() {
    if (this.currentWorkout && this.currentWorkout.exercises[this.currentExerciseIndex]) {
      return this.currentWorkout.exercises[this.currentExerciseIndex];
    }
    return null;
  }

  notifyChange() {
    if (this.onStateChange) {
      this.onStateChange();
    }
  }
}