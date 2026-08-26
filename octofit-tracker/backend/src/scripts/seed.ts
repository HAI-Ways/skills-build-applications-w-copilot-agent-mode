import { connectDatabase, disconnectDatabase } from '../config/database';
import Activity from '../models/Activity';
import Leaderboard from '../models/Leaderboard';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    console.log('Seed the octofit_db database with test data');
    await connectDatabase();

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
      {
        username: 'alex.runner',
        email: 'alex.runner@example.com',
        displayName: 'Alex Rivera',
        role: 'member',
      },
      {
        username: 'jamie.lifts',
        email: 'jamie.lifts@example.com',
        displayName: 'Jamie Chen',
        role: 'member',
      },
      {
        username: 'sam.coach',
        email: 'sam.coach@example.com',
        displayName: 'Sam Okafor',
        role: 'coach',
      },
    ]);

    const teams = await Team.insertMany([
      {
        name: 'Trail Blazers',
        description: 'A supportive team focused on outdoor endurance.',
        members: [users[0]._id, users[2]._id],
      },
      {
        name: 'Strength League',
        description: 'A consistent crew building strength together.',
        members: [users[1]._id],
      },
    ]);

    await User.updateOne({ _id: users[0]._id }, { team: teams[0]._id });
    await User.updateOne({ _id: users[1]._id }, { team: teams[1]._id });
    await User.updateOne({ _id: users[2]._id }, { team: teams[0]._id });

    await Activity.insertMany([
      {
        user: users[0]._id,
        type: 'Trail run',
        durationMinutes: 42,
        calories: 410,
        completedAt: new Date('2026-08-24T07:30:00Z'),
      },
      {
        user: users[1]._id,
        type: 'Strength training',
        durationMinutes: 55,
        calories: 360,
        completedAt: new Date('2026-08-25T17:45:00Z'),
      },
      {
        user: users[2]._id,
        type: 'Cycling',
        durationMinutes: 68,
        calories: 620,
        completedAt: new Date('2026-08-26T06:15:00Z'),
      },
    ]);

    await Leaderboard.insertMany([
      { user: users[0]._id, points: 1280, rank: 1, period: 'current-week' },
      { user: users[2]._id, points: 1125, rank: 2, period: 'current-week' },
      { user: users[1]._id, points: 980, rank: 3, period: 'current-week' },
    ]);

    await Workout.insertMany([
      {
        title: 'Morning Momentum',
        description: 'A quick full-body session to start the day.',
        difficulty: 'beginner',
        durationMinutes: 20,
        exercises: ['Bodyweight squats', 'Incline push-ups', 'Plank'],
      },
      {
        title: 'Power Builder',
        description: 'A balanced strength session for steady progress.',
        difficulty: 'intermediate',
        durationMinutes: 45,
        exercises: ['Goblet squats', 'Dumbbell rows', 'Reverse lunges', 'Dead bugs'],
      },
    ]);

    console.log('Database seeding complete');
    await disconnectDatabase();
  } catch (error) {
    console.error('Error seeding database:', error);
    await disconnectDatabase();
    process.exit(1);
  }
}

seedDatabase();
