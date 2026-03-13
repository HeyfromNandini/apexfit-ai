import { GoalSelectionScreen } from './screens/GoalSelectionScreen.js';
import { WorkoutScreen } from './screens/WorkoutScreen.js';
import { AppState } from './state/AppState.js';

export function renderApp(root) {
  const appState = new AppState();

  function render() {
    root.innerHTML = '';

    if (!appState.selectedGoal || !appState.selectedMuscleGroup) {
      const screen = new GoalSelectionScreen(appState, handleStateChange);
      root.appendChild(screen.render());
    } else {
      const screen = new WorkoutScreen(appState, handleStateChange);
      root.appendChild(screen.render());
    }
  }

  function handleStateChange() {
    render();
  }

  appState.onStateChange = handleStateChange;
  render();
}