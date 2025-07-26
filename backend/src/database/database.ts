import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, '../../data/tasks.db');

export class Database {
  private db: sqlite3.Database;

  constructor() {
    // Initialize SQLite database for task storage
    this.db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Error opening database:', err);
      } else {
        console.log('Connected to SQLite database');
        this.initializeTables();
      }
    });
  }

  private initializeTables(): void {
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT NOT NULL,
        due_date TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )
    `;

    this.db.run(createTableSQL, (err) => {
      if (err) {
        console.error('Error creating table:', err);
      } else {
        console.log('Tasks table initialized');
      }
    });
  }

  public async waitForInitialization(): Promise<void> {
    return new Promise((resolve) => {
      const checkTable = () => {
        this.db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='tasks'", (err, row) => {
          if (err || !row) {
            setTimeout(checkTable, 50);
          } else {
            resolve();
          }
        });
      };
      checkTable();
    });
  }

  public getDatabase(): sqlite3.Database {
    return this.db;
  }

  public close(): void {
    this.db.close((err) => {
      if (err) {
        console.error('Error closing database:', err);
      } else {
        console.log('Database connection closed');
      }
    });
  }
}

export const database = new Database(); 