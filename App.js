import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';

// WICHTIG: Prüfe, ob diese Dateien wirklich in src/screens/ liegen!
import StatusScreen from './src/screens/StatusScreen';
import LogbuchScreen from './src/screens/LogbuchScreen';
import TrendScreen from './src/screens/TrendScreen';
import ZielScreen from './src/screens/ZielScreen';
import SetupScreen from './src/screens/SetupScreen';

const Tab = createBottomTabNavigator();

export default function App() {
    const [isFirstLaunch, setIsFirstLaunch] = useState(null);

    useEffect(() => {
        async function checkWeight() {
            try {
                const weight = await AsyncStorage.getItem('user_weight');
                setIsFirstLaunch(weight === null);
            } catch (e) {
                setIsFirstLaunch(true);
            }
        }
        checkWeight();
    }, []);

    if (isFirstLaunch === null) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#2ecc71" />
            </View>
        );
    }

    if (isFirstLaunch) {
        return (
            <SetupScreen
                onComplete={async (w) => {
                    console.log("Empfange Gewicht in App.js:", w); // Zweiter Check
                    try {
                        await AsyncStorage.setItem('user_weight', w);
                        setIsFirstLaunch(false); // <--- Hier MUSS die App reagieren
                    } catch (e) {
                        console.error("Speicherfehler:", e);
                    }
                }}
            />
        );
    }

    return (
        <NavigationContainer>
            <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#2ecc71' }}>
                <Tab.Screen name="Status" component={StatusScreen} />
                <Tab.Screen name="Logbuch" component={LogbuchScreen} />
                <Tab.Screen name="Trend" component={TrendScreen} />
                <Tab.Screen name="Ziel" component={ZielScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}