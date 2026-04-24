import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Hier importieren wir DEINE Dateien aus dem src-Ordner
import StatusScreen from './src/screens/StatusScreen';
import LogbuchScreen from './src/screens/LogbuchScreen';
import TrendScreen from './src/screens/TrendScreen';
import ZielScreen from './src/screens/ZielScreen';
import SetupScreen from './src/screens/SetupScreen';

const Tab = createBottomTabNavigator();

export default function App() {
    const [isFirstLaunch, setIsFirstLaunch] = useState(null);

    useEffect(() => {
        const checkFirstLaunch = async () => {
            const weight = await AsyncStorage.getItem('user_weight');
            setIsFirstLaunch(weight === null);
        };
        checkFirstLaunch();
    }, []);

    if (isFirstLaunch === null) {
        return <View style={{flex:1, justifyContent:'center'}}><ActivityIndicator size="large" color="#2ecc71" /></View>;
    }

    // Wenn kein Gewicht da ist -> SetupScreen (DEIN Welcome Screen)
    if (isFirstLaunch) {
        return <SetupScreen onComplete={async (w) => {
            await AsyncStorage.setItem('user_weight', w);
            setIsFirstLaunch(false);
        }} />;
    }

    // Wenn Gewicht da ist -> Die 4 Tabs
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