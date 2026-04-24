import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

export default function StatusScreen() {
    const [consumed, setConsumed] = useState(0);
    const [inputCalories, setInputCalories] = useState('');

    // Dieser Wert würde später aus deiner Formel berechnet werden
    const dailyGoal = 2200;
    const remaining = dailyGoal - consumed;

    const addCalories = () => {
        const calories = parseInt(inputCalories);
        if (!isNaN(calories) && calories > 0) {
            setConsumed(consumed + calories);
            setInputCalories('');
            // Hier würde später der Datenbank-Eintrag (SQLite) passieren
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Noch verfügbar heute</Text>
                <Text style={[styles.bigNumber, { color: remaining < 0 ? '#e74c3c' : '#2ecc71' }]}>
                    {remaining} kcal
                </Text>
                <Text style={styles.details}>Ziel: {dailyGoal} | Aufgenommen: {consumed}</Text>
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Mahlzeit kcal (z.B. 450)"
                    keyboardType="numeric"
                    value={inputCalories}
                    onChangeText={setInputCalories}
                />
                <TouchableOpacity style={styles.addButton} onPress={addCalories}>
                    <Text style={styles.addButtonText}>Hinzufügen</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
    card: { backgroundColor: '#fff', padding: 30, borderRadius: 16, alignItems: 'center', marginTop: 20, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
    cardTitle: { fontSize: 18, color: '#666', marginBottom: 10 },
    bigNumber: { fontSize: 48, fontWeight: 'bold', marginBottom: 10 },
    details: { fontSize: 14, color: '#999' },
    inputContainer: { flexDirection: 'row', marginTop: 30 },
    input: { flex: 1, backgroundColor: '#fff', padding: 15, borderRadius: 12, fontSize: 16, elevation: 2 },
    addButton: { backgroundColor: '#2ecc71', justifyContent: 'center', paddingHorizontal: 20, borderRadius: 12, marginLeft: 10 },
    addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});