import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    TouchableWithoutFeedback,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ZielScreen() {
    const [currentWeight, setCurrentWeight] = useState('');
    const [targetWeight, setTargetWeight] = useState('');
    const [daysToGoal, setDaysToGoal] = useState(null);

    // Daten beim Laden abrufen
    useEffect(() => {
        const loadData = async () => {
            const savedCurrent = await AsyncStorage.getItem('user_weight');
            if (savedCurrent) setCurrentWeight(savedCurrent);
        };
        loadData();
    }, []);

    // Prognose berechnen, sobald sich die Werte ändern
    useEffect(() => {
        if (currentWeight && targetWeight) {
            const diff = parseFloat(currentWeight) - parseFloat(targetWeight);
            if (diff > 0) {
                // Beispiel-Formel: 0.07kg Abnahme pro Tag (~500kcal Defizit)
                const days = Math.ceil(diff / 0.07);
                setDaysToGoal(days);
            } else {
                setDaysToGoal(0);
            }
        }
    }, [currentWeight, targetWeight]);

    const handleSave = async () => {
        await AsyncStorage.setItem('target_weight', targetWeight);
        Keyboard.dismiss();
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.container}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Text style={styles.title}>Dein Ziel</Text>

                    {/* Eingabe-Bereich */}
                    <View style={styles.inputCard}>
                        <Text style={styles.label}>Aktuelles Gewicht: {currentWeight} kg</Text>

                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>Wunschgewicht (kg)</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="z.B. 75"
                                keyboardType="numeric"
                                value={targetWeight}
                                onChangeText={setTargetWeight}
                            />
                        </View>

                        <TouchableOpacity style={styles.button} onPress={handleSave}>
                            <Text style={styles.buttonText}>Speichern</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Die dynamische Prognose-Kachel */}
                    {daysToGoal > 0 && (
                        <View style={styles.predictionCard}>
                            <Text style={styles.predictionEmoji}>🎯</Text>
                            <View>
                                <Text style={styles.predictionTitle}>Voraussichtliche Dauer</Text>
                                <Text style={styles.predictionValue}>
                                    Noch <Text style={styles.highlight}>{daysToGoal} Tage</Text>
                                </Text>
                                <Text style={styles.predictionSub}>bei durchschnittlichem Defizit</Text>
                            </View>
                        </View>
                    )}

                    <View style={styles.infoBox}>
                        <Text style={styles.infoText}>
                            Die Berechnung basiert auf der Differenz zwischen deinem Startgewicht und deinem Wunschgewicht.
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f6fa' },
    scrollContent: { padding: 20, paddingTop: 60 },
    title: { fontSize: 32, fontWeight: 'bold', marginBottom: 30, color: '#2f3640' },
    inputCard: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        marginBottom: 20,
    },
    label: { fontSize: 16, color: '#7f8c8d', marginBottom: 20 },
    inputGroup: { marginBottom: 20 },
    inputLabel: { fontSize: 14, fontWeight: 'bold', color: '#2ecc71', marginBottom: 8 },
    input: {
        backgroundColor: '#f9f9f9',
        padding: 15,
        borderRadius: 12,
        fontSize: 18,
        borderWidth: 1,
        borderColor: '#eee',
    },
    button: {
        backgroundColor: '#2ecc71',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

    // Prognose Kachel Styles
    predictionCard: {
        backgroundColor: '#2f3640', // Dunkle, edle Kachel
        padding: 20,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    predictionEmoji: { fontSize: 40, marginRight: 20 },
    predictionTitle: { color: '#dcdde1', fontSize: 14 },
    predictionValue: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginVertical: 2 },
    highlight: { color: '#2ecc71' },
    predictionSub: { color: '#7f8c8d', fontSize: 12 },

    infoBox: { padding: 15, alignItems: 'center' },
    infoText: { color: '#95a5a6', textAlign: 'center', fontSize: 13 }
});