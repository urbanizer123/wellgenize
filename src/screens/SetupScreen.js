import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

export default function SetupScreen({ onComplete }) {
    const [weight, setWeight] = useState('');

    const handleSave = () => {
        if (weight.trim() !== '') {
            // Das Speichern in AsyncStorage passiert in der App.js, wir übergeben hier nur den Wert
            onComplete(weight);
        }
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
            <Text style={styles.title}>Willkommen!</Text>
            <Text style={styles.subtitle}>Lass uns mit deinem aktuellen Gewicht starten.</Text>

            <TextInput
                style={styles.input}
                placeholder="Gewicht in kg (z.B. 80.5)"
                keyboardType="numeric"
                value={weight}
                onChangeText={setWeight}
            />

            <TouchableOpacity style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Speichern & Loslegen</Text>
            </TouchableOpacity>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f8f9fa' },
    title: { fontSize: 32, fontWeight: 'bold', color: '#333', marginBottom: 10, textAlign: 'center' },
    subtitle: { fontSize: 16, color: '#666', marginBottom: 30, textAlign: 'center' },
    input: { backgroundColor: '#fff', padding: 15, borderRadius: 12, fontSize: 18, marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
    button: { backgroundColor: '#2ecc71', padding: 15, borderRadius: 12, alignItems: 'center' },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});