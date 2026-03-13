# AI-Powered 3D Fitness Trainer

An interactive workout system with a virtual 3D trainer that demonstrates exercises dynamically based on user-selected fitness goals. The system features voice command control, real-time 3D animations, and personalized workout generation.

## Features

- **Interactive Goal Selection**: Choose from 6 fitness goals (Muscle Building, Weight Loss, Fat Burn, Strength Training, Flexibility, Endurance)
- **Target Muscle Groups**: Select from 8 muscle groups (Full Body, Abs, Arms, Chest, Back, Legs, Shoulders, Core)
- **Difficulty Levels**: Beginner, Intermediate, and Advanced workout modes
- **3D Trainer Avatar**: Dynamic 3D character performing exercise animations in real-time
- **18+ Unique Exercises**: With corresponding animations (Squats, Push-ups, Lunges, Burpees, and more)
- **Voice Command Control**: Hands-free workout control using Web Speech API
  - "Next exercise" - Move to next workout
  - "Pause workout" - Stop animation
  - "Resume" - Continue workout
  - "Repeat exercise" - Restart current exercise
  - "End workout" - Terminate session
- **Responsive UI**: Works seamlessly on desktop and mobile
- **Backend API**: Express.js server with SQLite database

## Project Structure

```
/workspace
├── backend/
│   ├── server.js           # Express server entry point
│   ├── database.js         # SQLite database setup and seeding
│   ├── package.json        # Backend dependencies
│   └── routes/
│       └── workouts.js     # API endpoints for workouts
├── src/
│   ├── main.js             # Application entry point
│   ├── app.js              # Main app component
│   ├── api/
│   │   └── api.js          # API client functions
│   ├── state/
│   │   └── AppState.js     # Application state management
│   ├── screens/
│   │   ├── GoalSelectionScreen.js     # Goal and muscle group selection
│   │   └── WorkoutScreen.js           # Workout display and controls
│   ├── 3d/
│   │   └── Trainer3D.js    # 3D trainer with animations using Three.js
│   └── voice/
│       └── VoiceCommand.js # Voice recognition implementation
├── public/
│   └── styles/
│       └── main.css        # Styling
├── index.html              # Main HTML file
├── package.json            # Frontend dependencies
└── vite.config.js          # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install backend dependencies:
```bash
cd /workspace/backend
npm install
```

2. Install frontend dependencies:
```bash
cd /workspace
npm install
```

### Running the Application

**Start the backend server** (Terminal 1):
```bash
cd /workspace/backend
npm start
```

The backend will be available at `http://localhost:3000`

**Start the frontend development server** (Terminal 2):
```bash
cd /workspace
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/workouts/goals` - Get all fitness goals
- `GET /api/workouts/muscle-groups` - Get all muscle groups
- `POST /api/workouts/generate` - Generate workout based on goal, muscle group, and difficulty

### Generate Workout Request

```bash
POST http://localhost:3000/api/workouts/generate
Content-Type: application/json

{
  "goalId": 1,
  "muscleGroupId": 1,
  "difficulty": "Beginner"
}
```

## Database Schema

### Tables

- **fitness_goals**: Stores available workout goals
- **muscle_groups**: Stores target muscle groups
- **exercises**: Complete exercise library with animations
- **exercise_goal_mapping**: Maps exercises to fitness goals

### Pre-populated Data

- 6 Fitness Goals
- 8 Muscle Groups
- 18+ Exercises with animations

## Technology Stack

### Backend

- **Express.js**: Web server framework
- **better-sqlite3**: SQLite database driver
- **CORS**: Cross-origin resource sharing

### Frontend

- **Vanilla JavaScript**: Core application logic
- **Three.js**: 3D graphics and animations
- **Web Speech API**: Voice recognition
- **Vite**: Build tool and dev server
- **CSS3**: Responsive styling

## Features in Detail

### 3D Trainer Animations

The trainer supports animations for all exercises:
- Jumping Jacks
- Squats
- Push-ups
- Lunges
- Mountain Climbers
- Burpees
- Plank
- Crunches
- High Knees
- Dumbbell Rows
- Shoulder Press
- Bicep Curls
- Tricep Dips
- Leg Press
- Yoga Flow
- Running
- Deadlifts
- Box Jumps

### Voice Commands

The system uses the Web Speech API for continuous voice recognition. Simply speak any of the supported commands while the workout is running.

### Responsive Design

The application adapts to different screen sizes:
- Desktop (1024px+): Full layout with side-by-side trainer and info
- Tablet (768px-1024px): Stacked layout with adjusted sizes
- Mobile (< 768px): Optimized for single-column display

## Future Enhancements

1. **AI Posture Correction**: Real-time pose detection using MediaPipe
2. **Performance Analytics**: Track workout history and progress
3. **Custom Workouts**: Allow users to create custom exercise routines
4. **Multiplayer Mode**: Group workouts with virtual trainers
5. **Leaderboards**: Compete with other users
6. **Music Integration**: Add background music to workouts
7. **Wearable Integration**: Connect with fitness trackers
8. **AR Mode**: Augmented reality workout visualization

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT

## Support

For issues or feedback, please visit: https://github.com/anomalyco/opencode