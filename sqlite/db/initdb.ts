import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('myapp.db');

export const initDB = () => {
    try {
        db.withTransactionSync(() => {
            db.runSync(`
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    age INTEGER NOT NULL,
                    email TEXT NOT NULL DEFAULT ''
                );
            `);
            db.runSync(`
                CREATE TABLE IF NOT EXISTS notes (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    content TEXT NOT NULL,
                    user_id INTEGER NOT NULL,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                );
            `);
        });
        console.log('All tables ready.');
    } catch (error) {
        console.error('Error initializing DB:', error);
    }
};
