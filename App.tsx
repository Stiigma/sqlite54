import { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { enableScreens } from 'react-native-screens';
import { StatusBar } from 'expo-status-bar';

import { initDB } from './sqlite/db/initdb';
import UsersScreen from './screens/UsersScreen';
import NotesScreen from './screens/NotesScreen';

enableScreens();

const Tab = createBottomTabNavigator();

export default function App() {
    useEffect(() => {
        initDB();
    }, []);

    return (
        <SafeAreaProvider>
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={{
                    tabBarActiveTintColor: '#4CAF50',
                    tabBarInactiveTintColor: '#888',
                    headerShown: true,
                }}
            >
                <Tab.Screen
                    name="Usuarios"
                    component={UsersScreen}
                    options={{ title: 'Usuarios' }}
                />
                <Tab.Screen
                    name="Notas"
                    component={NotesScreen}
                    options={{ title: 'Notas' }}
                />
            </Tab.Navigator>
            <StatusBar style="auto" />
        </NavigationContainer>
        </SafeAreaProvider>
    );
}
