import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet,
    Image,
    KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard
} from 'react-native';

export default function SetupScreen({ onComplete }) {
    const [weight, setWeight] = useState('');

    const handleSave = () => {
        Keyboard.dismiss();
        // Wir ersetzen Komma durch Punkt, falls der Nutzer ein Komma nutzt
        const formattedWeight = weight.replace(',', '.');
        if (formattedWeight.trim() !== '' && !isNaN(formattedWeight)) {
            onComplete(formattedWeight);
        } else {
            alert("Bitte gib ein gültiges Gewicht ein (z.B. 105.5).");
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View style={styles.container}>

                <View style={styles.header}>
                    <Text style={styles.welcomeText}>Willkommen bei</Text>
                    <Image
                        source={require('../../assets/images/logo.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0} // Höherer Offset für mehr Platz
                    style={styles.content}
                >
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Lass uns starten</Text>
                        <Text style={styles.subtitle}>Wie viel wiegst du aktuell?</Text>

                        <View style={styles.inputGroup}>
                            <TextInput
                                style={styles.input}
                                placeholder="00.0"
                                keyboardType="decimal-pad" // <--- Ermöglicht Punkt/Komma auf iOS/Android
                                value={weight}
                                onChangeText={setWeight}
                                maxLength={5} // Ermöglicht z.B. 120.5
                            />
                            <Text style={styles.unit}>kg</Text>
                        </View>

                        <TouchableOpacity style={styles.button} onPress={handleSave}>
                            <Text style={styles.buttonText}>Speichern & Loslegen</Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>

            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flex: 1, // Header etwas kleiner gemacht, um mehr Platz für die Card zu schaffen
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 40,
    },
    welcomeText: {
        fontSize: 18,
        color: '#7f8c8d',
        marginBottom: 5,
    },
    logo: {
        width: 160,
        height: 160,
    },
    content: {
        flex: 2,
        paddingHorizontal: 20,
        justifyContent: 'flex-start',
    },
    card: {
        backgroundColor: '#f9f9f9',
        padding: 25,
        borderRadius: 25,
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 2 },
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: '#7f8c8d',
        marginBottom: 20,
    },
    inputGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 25,
        justifyContent: 'center',
        width: '100%',
    },
    input: {
        fontSize: 40, // Etwas kleinere Schrift als vorher, damit 5 Zeichen nebeneinander passen
        fontWeight: 'bold',
        color: '#2ecc71',
        borderWidth: 2,
        borderColor: '#eee',
        borderRadius: 15,
        paddingHorizontal: 15,
        textAlign: 'center',
        backgroundColor: '#fff',
        minWidth: 160, // Breite deutlich erhöht
        height: 80,
    },
    unit: {
        fontSize: 24,
        color: '#7f8c8d',
        marginLeft: 10,
        fontWeight: '600',
    },
    button: {
        backgroundColor: '#2ecc71',
        paddingVertical: 16,
        borderRadius: 15,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 18,
    },
});