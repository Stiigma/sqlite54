import { db } from '../initdb';

export interface Note {
    id?: number;
    title: string;
    content: string;
    user_id: number;
}

// CREATE
export const createNote = (note: Note): boolean => {
    try {
        db.runSync(
            'INSERT INTO notes (title, content, user_id) VALUES (?, ?, ?);',
            [note.title, note.content, note.user_id]
        );
        console.log('Note created:', note.title);
        return true;
    } catch (error) {
        console.error('Error creating note:', error);
        return false;
    }
};

// READ ALL
export const getAllNotes = (): Note[] => {
    try {
        const result = db.getAllSync<Note>('SELECT * FROM notes;');
        return result;
    } catch (error) {
        console.error('Error getting notes:', error);
        return [];
    }
};

// READ BY ID
export const getNoteById = (id: number): Note | null => {
    try {
        const result = db.getFirstSync<Note>(
            'SELECT * FROM notes WHERE id = ?;',
            [id]
        );
        return result ?? null;
    } catch (error) {
        console.error('Error getting note:', error);
        return null;
    }
};

// READ BY USER ID
export const getNotesByUserId = (user_id: number): Note[] => {
    try {
        const result = db.getAllSync<Note>(
            'SELECT * FROM notes WHERE user_id = ?;',
            [user_id]
        );
        return result;
    } catch (error) {
        console.error('Error getting notes by user:', error);
        return [];
    }
};

// UPDATE
export const updateNote = (id: number, note: Partial<Note>): boolean => {
    try {
        db.runSync(
            'UPDATE notes SET title = ?, content = ? WHERE id = ?;',
            [note.title ?? '', note.content ?? '', id]
        );
        console.log('Note updated:', id);
        return true;
    } catch (error) {
        console.error('Error updating note:', error);
        return false;
    }
};

// DELETE
export const deleteNote = (id: number): boolean => {
    try {
        db.runSync('DELETE FROM notes WHERE id = ?;', [id]);
        console.log('Note deleted:', id);
        return true;
    } catch (error) {
        console.error('Error deleting note:', error);
        return false;
    }
};
