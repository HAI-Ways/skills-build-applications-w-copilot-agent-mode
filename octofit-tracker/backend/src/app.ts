import express, { Request, Response } from 'express';
import { Model, Document } from 'mongoose';
import Activity from './models/Activity';
import Leaderboard from './models/Leaderboard';
import Team from './models/Team';
import User from './models/User';
import Workout from './models/Workout';

const app = express();

app.use(express.json());

const codespaceName = process.env.CODESPACE_NAME;
export const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.get('/', (_request: Request, response: Response) => {
  response.json({
    name: 'Octofit Tracker API',
    apiBaseUrl,
  });
});

function listResources<T extends Document>(
  model: Model<T>,
  sort?: Record<string, 1 | -1>,
  populatePaths: string[] = [],
) {
  return async (_request: Request, response: Response): Promise<void> => {
    try {
      const query = model.find().sort(sort);
      populatePaths.forEach((path) => query.populate(path));
      const resources = await query.lean();
      response.json(resources);
    } catch (error) {
      console.error('Error reading API resource:', error);
      response.status(500).json({ error: 'Unable to load resource' });
    }
  };
}

app.get('/api/users/', listResources(User, { displayName: 1 }));
app.get('/api/teams/', listResources(Team, { name: 1 }, ['members']));
app.get('/api/activities/', listResources(Activity, { completedAt: -1 }, ['user']));
app.get('/api/leaderboard/', listResources(Leaderboard, { rank: 1 }, ['user']));
app.get('/api/workouts/', listResources(Workout, { title: 1 }));

export default app;