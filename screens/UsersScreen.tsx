import { useState, useEffect } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    FlatList, Alert, StyleSheet,
} from 'react-native';
import { createUser, getAllUsers, User } from '../sqlite/db/users/user';
import { useUserStore } from '../store/useUserStore';

export default function UsersScreen() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const [users, setUsers] = useState<User[]>([]);

    const { selectedUser, setSelectedUser } = useUserStore();

    useEffect(() => {
        setUsers(getAllUsers());
    }, []);

    const handleRegister = () => {
        if (!name.trim() || !age.trim() || !email.trim()) {
            Alert.alert('Error', 'Por favor completa todos los campos.');
            return;
        }
        const parsedAge = parseInt(age, 10);
        if (isNaN(parsedAge) || parsedAge <= 0) {
            Alert.alert('Error', 'La edad debe ser un número válido.');
            return;
        }
        const ok = createUser({ name: name.trim(), age: parsedAge, email: email.trim() });
        if (ok) {
            setUsers(getAllUsers());
            setName('');
            setAge('');
            setEmail('');
        } else {
            Alert.alert('Error', 'No se pudo registrar el usuario.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Registro de Usuario</Text>

            <TextInput
                style={styles.input}
                placeholder="Nombre"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Edad"
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
            />

            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>Registrar</Text>
            </TouchableOpacity>

            <Text style={styles.subtitle}>Usuarios registrados</Text>

            <FlatList
                data={users}
                keyExtractor={(item) => String(item.id)}
                style={styles.list}
                renderItem={({ item }) => {
                    const isSelected = selectedUser?.id === item.id;
                    return (
                        <View style={[styles.userItem, isSelected && styles.userItemSelected]}>
                            <View style={styles.userInfo}>
                                <Text style={styles.userName}>{item.name}</Text>
                                <Text style={styles.userEmail}>{item.email}</Text>
                                <Text style={styles.userAge}>{item.age} años</Text>
                            </View>
                            <TouchableOpacity
                                style={[styles.loadBtn, isSelected && styles.loadBtnSelected]}
                                onPress={() => setSelectedUser(item)}
                            >
                                <Text style={styles.loadBtnText}>
                                    {isSelected ? 'Seleccionado' : 'Cargar'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    );
                }}
                ListEmptyComponent={<Text style={styles.empty}>Sin usuarios aún.</Text>}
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
        marginBottom: 16,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        fontSize: 16,
    },
    button: {
        backgroundColor: '#4CAF50',
        borderRadius: 8,
        padding: 14,
        alignItems: 'center',
        marginBottom: 24,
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
    userItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 8,
    },
    userItemSelected: {
        borderColor: '#4CAF50',
        backgroundColor: '#f0fdf4',
    },
    userInfo: { flex: 1 },
    userName: { fontSize: 16, fontWeight: '600' },
    userEmail: { fontSize: 13, color: '#666', marginTop: 2 },
    userAge: { fontSize: 13, color: '#888', marginTop: 2 },
    loadBtn: {
        backgroundColor: '#2196F3',
        borderRadius: 6,
        paddingVertical: 6,
        paddingHorizontal: 12,
        marginLeft: 8,
    },
    loadBtnSelected: {
        backgroundColor: '#4CAF50',
    },
    loadBtnText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },
    empty: {
        textAlign: 'center',
        color: '#aaa',
        marginTop: 20,
    },
});
