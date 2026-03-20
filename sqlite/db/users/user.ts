import { db } from '../initdb';

export interface User {
    id?: number;
    name: string;
    age: number;
    email: string;
}

// CREATE
export const createUser = (user: User): boolean => {
    try {
        db.runSync(
            'INSERT INTO users (name, age, email) VALUES (?, ?, ?);',
            [user.name, user.age, user.email]
        );
        console.log('User created:', user.name);
        return true;
    } catch (error) {
        console.error('Error creating user:', error);
        return false;
    }
};

// READ ALL
export const getAllUsers = (): User[] => {
    try {
        const result = db.getAllSync<User>('SELECT * FROM users;');
        return result;
    } catch (error) {
        console.error('Error getting users:', error);
        return [];
    }
};

// READ BY ID
export const getUserById = (id: number): User | null => {
    try {
        const result = db.getFirstSync<User>(
            'SELECT * FROM users WHERE id = ?;',
            [id]
        );
        return result ?? null;
    } catch (error) {
        console.error('Error getting user:', error);
        return null;
    }
};

// UPDATE
export const updateUser = (id: number, user: Partial<User>): boolean => {
    try {
        db.runSync(
            'UPDATE users SET name = ?, age = ?, email = ? WHERE id = ?;',
            [user.name ?? '', user.age ?? 0, user.email ?? '', id]
        );
        console.log('User updated:', id);
        return true;
    } catch (error) {
        console.error('Error updating user:', error);
        return false;
    }
};

// DELETE
export const deleteUser = (id: number): boolean => {
    try {
        db.runSync('DELETE FROM users WHERE id = ?;', [id]);
        console.log('User deleted:', id);
        return true;
    } catch (error) {
        console.error('Error deleting user:', error);
        return false;
    }
};
