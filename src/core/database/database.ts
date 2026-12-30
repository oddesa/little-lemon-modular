import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

const DATABASE_NAME = 'little-lemon.db';

let databasePromise: Promise<SQLiteDatabase> | null = null;

// Opens the app's SQLite database once and hands the same connection to every caller.
export function getDatabase(): Promise<SQLiteDatabase> {
  databasePromise ??= openDatabaseAsync(DATABASE_NAME);
  return databasePromise;
}
