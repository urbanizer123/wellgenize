import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Keyboard } from 'react-native'; // <--- Oben bei den anderen Imports hinzufügen

const dummyData = [
    { id: '1', date: 'Heute', calories: 1850, goal: 2200 },
    { id: '2', date: 'Gestern', calories: 2300, goal: 2200 },
    { id: '3', date: 'Vorgestern', calories: 2100, goal: 2200 },
];

export default function LogbuchScreen() {
    const renderItem = ({ item }) => (
        <View style={styles.logItem}>
            <Text style={styles.date}>{item.date}</Text>
            <View style={styles.stats}>
                <Text style={styles.calories}>{item.calories} kcal</Text>
                <Text style={{ color: item.calories > item.goal ? '#e74c3c' : '#2ecc71', fontWeight: 'bold' }}>
                    {item.calories > item.goal ? 'Über' : 'Unter'} Ziel
                </Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={dummyData}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 20 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    logItem: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 1 },
    date: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    stats: { alignItems: 'flex-end' },
    calories: { fontSize: 16, color: '#666', marginBottom: 5 }
});