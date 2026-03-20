import { useState, useEffect } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    FlatList, Alert, StyleSheet,
} from 'react-native';
import { createNote, getNotesByUserId, Note } from '../sqlite/db/notes/note';
import { useUserStore } from '../store/useUserStore';

export default function NotesScreen() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [notes, setNotes] = useState<Note[]>([]);

    const { selectedUser } = useUserStore();

    useEffect(() => {
        if (selectedUser?.id !== undefined) {
            setNotes(getNotesByUserId(selectedUser.id!));
        } else {
            setNotes([]);
        }
    }, [selectedUser]);

    const handleCreate = () => {
        if (!selectedUser) {
            Alert.alert('Sin usuario', 'Primero carga un usuario en la pestaña Usuarios.');
            return;
        }
        if (!title.trim() || !content.trim()) {
            Alert.alert('Error', 'Por favor completa todos los campos.');
            return;
        }
        const ok = createNote({ title: title.trim(), content: content.trim(), user_id: selectedUser.id! });
        if (ok) {
            setNotes(getNotesByUserId(selectedUser.id!));
            setTitle('');
            setContent('');
        } else {
            Alert.alert('Error', 'No se pudo crear la nota.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Notas</Text>

            {selectedUser ? (
                <View style={styles.selectedBanner}>
                    <Text style={styles.selectedBannerText}>
                        Usuario: <Text style={styles.selectedBannerName}>{selectedUser.name}</Text>
                    </Text>
                </View>
            ) : (
                <View style={styles.noBanner}>
                    <Text style={styles.noBannerText}>
                        Ningún usuario seleccionado. Ve a la pestaña Usuarios y carga uno.
                    </Text>
                </View>
            )}

            <TextInput
                style={styles.input}
                placeholder="Título"
                value={title}
                onChangeText={setTitle}
                editable={!!selectedUser}
            />
            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Contenido"
                value={content}
                onChangeText={setContent}
                multiline
                numberOfLines={3}
                editable={!!selectedUser}
            />

            <TouchableOpacity
                style={[styles.button, !selectedUser && styles.buttonDisabled]}
                onPress={handleCreate}
                disabled={!selectedUser}
            >
                <Text style={styles.buttonText}>Agregar nota</Text>
            </TouchableOpacity>

            <Text style={styles.subtitle}>
                {selectedUser ? `Notas de ${selectedUser.name}` : 'Sin usuario cargado'}
            </Text>

            <FlatList
                data={notes}
                keyExtractor={(item) => String(item.id)}
                style={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.noteItem}>
                        <Text style={styles.noteTitle}>{item.title}</Text>
                        <Text style={styles.noteContent}>{item.content}</Text>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.empty}>
                        {selectedUser ? 'Este usuario no tiene notas.' : 'Carga un usuario para ver sus notas.'}
                    </Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 20,
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,
        textAlign: 'center',
    },
    selectedBanner: {
        backgroundColor: '#f0fdf4',
        borderColor: '#4CAF50',
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 14,
    },
    selectedBannerText: { color: '#333', fontSize: 14 },
    selectedBannerName: { fontWeight: 'bold', color: '#4CAF50' },
    noBanner: {
        backgroundColor: '#fff7ed',
        borderColor: '#f97316',
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 14,
    },
    noBannerText: { color: '#c2410c', fontSize: 13 },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        fontSize: 16,
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    button: {
        backgroundColor: '#4CAF50',
        borderRadius: 8,
        padding: 14,
        alignItems: 'center',
        marginBottom: 24,
    },
    buttonDisabled: {
        backgroundColor: '#bbb',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    list: { flex: 1 },
    noteItem: {
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 8,
    },
    noteTitle: { fontSize: 15, fontWeight: '600' },
    noteContent: { fontSize: 14, color: '#555', marginTop: 4 },
    empty: {
        textAlign: 'center',
        color: '#aaa',
        marginTop: 20,
    },
});
