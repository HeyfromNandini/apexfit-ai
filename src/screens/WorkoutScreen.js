import { Trainer3D } from '../3d/Trainer3D.js';
import { VoiceCommand } from '../voice/VoiceCommand.js';

export class WorkoutScreen {
  constructor(appState, onStateChange) {
    this.appState = appState;
    this.onStateChange = onStateChange;
    this.trainer3D = null;
    this.voiceCommand = null;
    this.exerciseTimer = null;
    this.exerciseStartTime = 0;
    this.isPaused = false;
  }

  render() {
    const container = document.createElement('div');
    container.className = 'screen workout-screen';

    const header = document.createElement('div');
    header.className = 'workout-header';
    const title = document.createElement('h1');
    title.textContent = `${this.appState.selectedGoal.name} - ${this.appState.selectedMuscleGroup.name}`;
    header.appendChild(title);
    container.appendChild(header);

    const mainContent = document.createElement('div');
    mainContent.className = 'workout-content';

    const trainerContainer = document.createElement('div');
    trainerContainer.id = 'trainer-3d-container';
    trainerContainer.className = 'trainer-container';
    mainContent.appendChild(trainerContainer);

    const exerciseInfo = document.createElement('div');
    exerciseInfo.className = 'exercise-info';

    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    const progress = document.createElement('div');
    progress.className = 'progress';
    const currentIndex = this.appState.currentExerciseIndex + 1;
    const totalExercises = this.appState.currentWorkout.exercises.length;
    progress.style.width = `${(currentIndex / totalExercises) * 100}%`;
    progress.textContent = `${currentIndex} / ${totalExercises}`;
    progressBar.appendChild(progress);
    exerciseInfo.appendChild(progressBar);

    const currentExercise = this.appState.getCurrentExercise();
    if (currentExercise) {
      const exerciseName = document.createElement('h2');
      exerciseName.textContent = currentExercise.name;
      exerciseInfo.appendChild(exerciseName);

      const exerciseDetails = document.createElement('div');
      exerciseDetails.className = 'exercise-details';
      let detailsHTML = `<p><strong>Difficulty:</strong> ${currentExercise.difficulty}</p>`;
      if (currentExercise.durationSeconds) {
        detailsHTML += `<p><strong>Duration:</strong> ${currentExercise.durationSeconds}s</p>`;
      }
      if (currentExercise.repetitions) {
        detailsHTML += `<p><strong>Reps:</strong> ${currentExercise.repetitions}</p>`;
      }
      exerciseDetails.innerHTML = detailsHTML;
      exerciseInfo.appendChild(exerciseDetails);
    }

    mainContent.appendChild(exerciseInfo);
    container.appendChild(mainContent);

    const controls = document.createElement('div');
    controls.className = 'workout-controls';

    const prevBtn = document.createElement('button');
    prevBtn.className = 'control-btn';
    prevBtn.textContent = 'Previous';
    prevBtn.disabled = this.appState.currentExerciseIndex === 0;
    prevBtn.addEventListener('click', () => {
      this.appState.previousExercise();
      this.onStateChange();
    });
    controls.appendChild(prevBtn);

    const pauseBtn = document.createElement('button');
    pauseBtn.className = 'control-btn primary';
    pauseBtn.textContent = this.appState.workoutPaused ? 'Resume' : 'Pause';
    pauseBtn.addEventListener('click', () => {
      this.appState.togglePause();
      this.onStateChange();
    });
    controls.appendChild(pauseBtn);

    const repeatBtn = document.createElement('button');
    repeatBtn.className = 'control-btn';
    repeatBtn.textContent = 'Repeat';
    repeatBtn.addEventListener('click', () => {
      this.appState.repeatExercise();
      this.onStateChange();
    });
    controls.appendChild(repeatBtn);

    const nextBtn = document.createElement('button');
    nextBtn.className = 'control-btn';
    nextBtn.textContent = 'Next';
    nextBtn.disabled = this.appState.currentExerciseIndex === this.appState.currentWorkout.exercises.length - 1;
    nextBtn.addEventListener('click', () => {
      if (this.appState.nextExercise()) {
        this.onStateChange();
      } else {
        this.finishWorkout();
      }
    });
    controls.appendChild(nextBtn);

    const endBtn = document.createElement('button');
    endBtn.className = 'control-btn danger';
    endBtn.textContent = 'End Workout';
    endBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to end the workout?')) {
        this.appState.resetWorkout();
        this.onStateChange();
      }
    });
    controls.appendChild(endBtn);

    container.appendChild(controls);

    const voiceInfo = document.createElement('div');
    voiceInfo.className = 'voice-info';
    voiceInfo.textContent = 'Voice commands: "next", "previous", "pause", "resume", "repeat", "stop"';
    container.appendChild(voiceInfo);

    setTimeout(() => {
      this.initializeTrainer3D(trainerContainer, currentExercise);
      this.initializeVoiceCommands();
    }, 100);

    return container;
  }

  initializeTrainer3D(container, exercise) {
    if (this.trainer3D) {
      this.trainer3D.destroy();
    }
    this.trainer3D = new Trainer3D(container);
    if (exercise) {
      this.trainer3D.playAnimation(exercise.animationKey);
    }
  }

  initializeVoiceCommands() {
    if (this.voiceCommand) {
      this.voiceCommand.stop();
    }
    this.voiceCommand = new VoiceCommand((command) => {
      this.handleVoiceCommand(command);
    });
    this.voiceCommand.start();
  }

  handleVoiceCommand(command) {
    const cmd = command.toLowerCase().trim();
    if (cmd.includes('next')) {
      if (this.appState.nextExercise()) {
        this.onStateChange();
      } else {
        this.finishWorkout();
      }
    } else if (cmd.includes('previous') || cmd.includes('back')) {
      this.appState.previousExercise();
      this.onStateChange();
    } else if (cmd.includes('pause')) {
      if (!this.appState.workoutPaused) {
        this.appState.togglePause();
        this.onStateChange();
      }
    } else if (cmd.includes('resume')) {
      if (this.appState.workoutPaused) {
        this.appState.togglePause();
        this.onStateChange();
      }
    } else if (cmd.includes('repeat')) {
      this.appState.repeatExercise();
      this.onStateChange();
    } else if (cmd.includes('stop') || cmd.includes('end')) {
      this.appState.resetWorkout();
      this.onStateChange();
    }
  }

  finishWorkout() {
    alert('Great job! Workout completed!');
    this.appState.resetWorkout();
    this.onStateChange();
  }
}