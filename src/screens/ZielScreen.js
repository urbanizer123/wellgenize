import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function ZielScreen() {
    const [targetWeight, setTargetWeight] = useState('');
    const [daysToGoal, setDaysToGoal] = useState(null);

    const calculateGoal = () => {
        // Dummy-Rechnung: Hier würdest du später das aktuelle Gewicht (aus AsyncStorage)
        // mit dem Zielgewicht abgleichen und anhand des Tagesdefizits die Tage errechnen.
        if(targetWeight) {
            setDaysToGoal(Math.floor(Math.random() * 60) + 30); // Nur als Platzhalter
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Neues Ziel setzen</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Zielgewicht in kg"
                    keyboardType="numeric"
                    value={targetWeight}
                    onChangeText={setTargetWeight}
                />
                <TouchableOpacity style={styles.button} onPress={calculateGoal}>
                    <Text style={styles.buttonText}>Berechnen</Text>
                </TouchableOpacity>
            </View>

            {daysToGoal && (
                <View style={styles.resultCard}>
                    <Text style={styles.resultTitle}>Voraussichtliche Dauer</Text>
                    <Text style={styles.resultNumber}>{daysToGoal} Tage</Text>
                    <Text style={styles.resultText}>Wenn du dich an dein berechnetes tägliches Kalorienziel hältst.</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 20 },
    inputContainer: { flexDirection: 'row', marginBottom: 30 },
    input: { flex: 1, backgroundColor: '#fff', padding: 15, borderRadius: 12, fontSize: 16, elevation: 2 },
    button: { backgroundColor: '#2ecc71', justifyContent: 'center', paddingHorizontal: 20, borderRadius: 12, marginLeft: 10 },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    resultCard: { backgroundColor: '#fff', padding: 25, borderRadius: 16, alignItems: 'center', elevation: 3 },
    resultTitle: { fontSize: 16, color: '#666', marginBottom: 10 },
    resultNumber: { fontSize: 40, fontWeight: 'bold', color: '#2ecc71', marginBottom: 10 },
    resultText: { textAlign: 'center', color: '#999', lineHeight: 22 }
});