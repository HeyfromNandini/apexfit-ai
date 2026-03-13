# AI-Powered 3D Fitness Trainer - Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Return to root and install frontend dependencies
cd ..
npm install
```

### 2. Start the Backend Server

Open a terminal and run:

```bash
cd backend
npm start
```

The backend will initialize the SQLite database and start listening on `http://localhost:3000`.

You should see output like:
```
Fitness Trainer API listening on port 3000
```

### 3. Start the Frontend Dev Server

Open another terminal and run:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`.

### 4. Access the Application

Open your browser and navigate to: `http://localhost:5173`

## Features to Try

### 1. Goal Selection
- Select a fitness goal (Muscle Building, Weight Loss, Fat Burn, Strength Training, Flexibility, Endurance)
- Select a target muscle group (Full Body, Abs, Arms, Chest, Back, Legs, Shoulders, Core)
- Choose a difficulty level (Beginner, Intermediate, Advanced)
- Click "Start Workout"

### 2. 3D Trainer
- Watch the 3D avatar perform the exercise
- The trainer animates based on the exercise type

### 3. Voice Commands
Allow browser access to microphone when prompted. Then speak commands:
- "Next exercise" - Move to next workout
- "Previous exercise" - Go back to previous
- "Pause" - Pause the workout
- "Resume" - Continue workout
- "Repeat" - Restart current exercise
- "Stop" or "End" - End the workout

### 4. Workout Controls
- Use button controls for workout navigation
- See progress bar showing exercise completion
- View exercise details (duration, reps, difficulty)

## Troubleshooting

### Backend not starting
- Ensure Node.js v16+ is installed
- Check if port 3000 is available
- Try removing `backend/database.db*` files and restart

### Frontend not loading
- Check if port 5173 is available
- Ensure backend is running on port 3000
- Check browser console for errors

### Voice commands not working
- Allow microphone access when browser prompts
- Use a compatible browser (Chrome, Firefox, Safari, Edge)
- Speak clearly and wait for recognition

### 3D Trainer not displaying
- Check if Three.js CDN is accessible
- Ensure WebGL is supported in your browser
- Check browser console for errors

## API Endpoints Reference

### GET /api/workouts/goals
Returns all available fitness goals

Response:
```json
[
  {
    "id": 1,
    "name": "Muscle Building",
    "description": "Build muscle mass and strength"
  }
]
```

### GET /api/workouts/muscle-groups
Returns all available muscle groups

Response:
```json
[
  {
    "id": 1,
    "name": "Full Body",
    "description": "All major muscle groups"
  }
]
```

### POST /api/workouts/generate
Generates a workout based on parameters

Request:
```json
{
  "goalId": 1,
  "muscleGroupId": 1,
  "difficulty": "Beginner"
}
```

Response:
```json
{
  "workoutId": "workout_1234567890",
  "exercises": [
    {
      "id": 1,
      "name": "Jumping Jacks",
      "description": "Jumping Jacks exercise",
      "difficulty": "Beginner",
      "durationSeconds": 30,
      "repetitions": null,
      "animationKey": "jumping_jacks"
    }
  ]
}
```

## Database Schema

The application uses SQLite with the following tables:

### fitness_goals
- id (INTEGER PRIMARY KEY)
- name (TEXT UNIQUE)
- description (TEXT)

### muscle_groups
- id (INTEGER PRIMARY KEY)
- name (TEXT UNIQUE)
- description (TEXT)

### exercises
- id (INTEGER PRIMARY KEY)
- name (TEXT)
- description (TEXT)
- muscle_group_id (INTEGER FOREIGN KEY)
- difficulty (TEXT)
- duration_seconds (INTEGER)
- repetitions (INTEGER)
- animation_key (TEXT)

### exercise_goal_mapping
- id (INTEGER PRIMARY KEY)
- exercise_id (INTEGER FOREIGN KEY)
- fitness_goal_id (INTEGER FOREIGN KEY)

## Building for Production

```bash
npm run build
```

This creates a `dist` folder with the production-ready application.

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_API_URL=http://localhost:3000
```

For production, update this to your backend URL.

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Modern browsers with WebGL and Web Speech API support are required.

## Performance Tips

1. Use Chrome/Edge for best performance
2. Clear browser cache if experiencing issues
3. Disable browser extensions that may interfere
4. Ensure adequate internet connection for Three.js CDN

## Support & Debugging

If you encounter issues:

1. Check the browser console (F12) for errors
2. Check the terminal for backend errors
3. Verify both frontend and backend are running
4. Clear browser cache and localStorage
5. Restart both services
6. Check firewall settings for port access

For detailed error logs, run the backend with:
```bash
NODE_DEBUG=* npm start
```

## Next Steps

After getting the app running:

1. Try different exercise combinations
2. Test voice commands with various audio inputs
3. Explore the responsive design on mobile
4. Check the database with: `sqlite3 backend/database.db`
5. Review the code in `src/` and `backend/` directories