import type { SQLiteDatabase } from '@/core/database';
import type { MenuFilter } from '../model/menuItem';
import type { MenuRecord, StoredMenuRecord } from './menuRecord';

// Bump this whenever the table's shape changes. Older tables are rebuilt,
// and the repository re-downloads the menu because the table is then empty.
const SCHEMA_VERSION = 2;

const CREATE_TABLE = `
  CREATE TABLE IF NOT EXISTS menu (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT NOT NULL,
    image_file TEXT NOT NULL,
    category TEXT NOT NULL
  );
`;

async function migrate(database: SQLiteDatabase) {
  const row = await database.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const version = row?.user_version ?? 0;
  if (version < SCHEMA_VERSION) {
    await database.execAsync(`
      DROP TABLE IF EXISTS menu;
      ${CREATE_TABLE}
      PRAGMA user_version = ${SCHEMA_VERSION};
    `);
  }
}

// Escapes LIKE wildcards so searching for "%" or "_" matches those characters literally.
function escapeLike(value: string) {
  return value.replace(/[\\%_]/g, (character) => `\\${character}`);
}

export function createMenuDatabase(getDatabase: () => Promise<SQLiteDatabase>) {
  let ready: Promise<SQLiteDatabase> | null = null;

  // Runs the migration the first time any method is called.
  function db() {
    ready ??= getDatabase()
      .then(async (database) => {
        await migrate(database);
        return database;
      })
      .catch((error) => {
        ready = null; // allow a retry
        throw error;
      });
    return ready;
  }

  return {
    async count(): Promise<number> {
      const database = await db();
      const row = await database.getFirstAsync<{ count: number }>(
        'SELECT COUNT(*) AS count FROM menu',
      );
      return row?.count ?? 0;
    },

    async replaceAll(records: MenuRecord[]): Promise<void> {
      const database = await db();
      await database.withTransactionAsync(async () => {
        await database.runAsync('DELETE FROM menu');
        for (const record of records) {
          await database.runAsync(
            'INSERT INTO menu (name, price, description, image_file, category) VALUES (?, ?, ?, ?, ?)',
            record.name,
            record.price,
            record.description,
            record.imageFile,
            record.category,
          );
        }
      });
    },

    // Categories in the order they first appear in the menu.
    async getCategories(): Promise<string[]> {
      const database = await db();
      const rows = await database.getAllAsync<{ category: string }>(
        'SELECT category FROM menu GROUP BY category ORDER BY MIN(id)',
      );
      return rows.map((row) => row.category);
    },

    async query({ search, categories }: MenuFilter): Promise<StoredMenuRecord[]> {
      const database = await db();
      const conditions = ["name LIKE ? ESCAPE '\\'"];
      const params: string[] = [`%${escapeLike(search.trim())}%`];

      if (categories.length > 0) {
        conditions.push(`category IN (${categories.map(() => '?').join(', ')})`);
        params.push(...categories);
      }

      return database.getAllAsync<StoredMenuRecord>(
        `SELECT id, name, price, description, image_file AS imageFile, category
         FROM menu
         WHERE ${conditions.join(' AND ')}
         ORDER BY id`,
        params,
      );
    },
  };
}

export type MenuDatabase = ReturnType<typeof createMenuDatabase>;
