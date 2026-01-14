import express, { type Express } from 'express';

import { ChattyServer } from './setupServer.js';
import databaseConnection from './setupDatabase.js';
import { config } from './config.js';

class Application {
  public initialize(): void {
    databaseConnection();
    const app: Express = express();
    const server: ChattyServer = new ChattyServer(app);
    server.start();
  }

  private loadConfig(): void {
    config.validateConfig();
  }
}

const application: Application = new Application();
application.initialize();
