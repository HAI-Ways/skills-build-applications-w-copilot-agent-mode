import app from './app';
import { connectDatabase } from './config/database';

const port = 8000;

async function startServer(): Promise<void> {
  try {
    await connectDatabase();
    app.listen(port, () => {
      console.log(`Octofit Tracker API listening on port ${port}`);
    });
  } catch (error) {
    console.error('Error starting the API:', error);
    process.exit(1);
  }
}

startServer();
