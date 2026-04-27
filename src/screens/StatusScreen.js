import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet,
    TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Platform,
    LayoutAnimation, UIManager
} from 'react-native';
// Wir importieren die SVG-Bausteine einzeln, das ist am sichersten
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function StatusScreen() {
    const [calories, setCalories] = useState('');
    const [consumedToday, setConsumedToday] = useState(0);

    const dailyGoal = 2000;
    const remaining = dailyGoal - consumedToday;
    const progress = Math.min(consumedToday / dailyGoal, 1);

    // SVG Berechnung für den Gradient-Ring
    const size = 240;
    const strokeWidth = 14;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (progress * circumference);

    const dismissKeyboard = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        Keyboard.dismiss();
    };

    const handleAddCalories = () => {
        const calValue = parseInt(calories);
        if (!isNaN(calValue)) {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
            setConsumedToday(consumedToday + calValue);
            setCalories('');
            dismissKeyboard();
        }
    };

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard} accessible={false}>
            <View style={styles.container}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    keyboardVerticalOffset={Platform.OS === "ios" ? 120 : 0}
                    style={styles.flexContainer}
                >
                    <View style={styles.innerContainer}>

                        <View style={styles.mainContent}>
                            {/* RING BEREICH */}
                            <View style={styles.card}>
                                <Text style={styles.label}>Verbleibend</Text>

                                <View style={styles.progressWrapper}>
                                    <Svg width={size} height={size}>
                                        <Defs>
                                            <LinearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <Stop offset="0%" stopColor="#00d2d3" />
                                                <Stop offset="100%" stopColor="#75c24e" />
                                            </LinearGradient>
                                        </Defs>
                                        {/* Hintergrund-Ring */}
                                        <Circle
                                            cx={size / 2}
                                            cy={size / 2}
                                            r={radius}
                                            stroke="#f1f2f6"
                                            strokeWidth={strokeWidth}
                                            fill="none"
                                        />
                                        {/* Fortschritts-Ring mit Gradient */}
                                        <Circle
                                            cx={size / 2}
                                            cy={size / 2}
                                            r={radius}
                                            stroke="url(#grad)"
                                            strokeWidth={strokeWidth}
                                            fill="none"
                                            strokeDasharray={circumference}
                                            strokeDashoffset={strokeDashoffset}
                                            strokeLinecap="round"
                                            transform={`rotate(-90, ${size / 2}, ${size / 2})`}
                                        />
                                    </Svg>

                                    <View style={styles.innerCircleText}>
                                        <Text style={[styles.remainingValue, { color: remaining < 0 ? '#ff5e57' : '#2d3436' }]}>
                                            {remaining.toLocaleString()}
                                        </Text>
                                        <Text style={styles.unitText}>kcal</Text>
                                    </View>
                                </View>

                                <Text style={styles.totalInfo}>Ziel: {dailyGoal} kcal</Text>
                            </View>

                            {/* EINGABE BEREICH */}
                            <View style={styles.inputArea}>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="0"
                                        placeholderTextColor="#b2bec3"
                                        keyboardType="numeric"
                                        value={calories}
                                        onChangeText={setCalories}
                                    />
                                </View>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.button}
                                    onPress={handleAddCalories}
                                >
                                    <Text style={styles.buttonText}>+</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                    </View>
                </KeyboardAvoidingView>
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#ffffff' },
    flexContainer: { flex: 1 },
    innerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
        paddingBottom: 140,
    },
    mainContent: { alignItems: 'center', width: '100%' },
    card: { alignItems: 'center', marginBottom: 50 },
    label: {
        fontSize: 14,
        color: '#a4b0be',
        marginBottom: 20,
        fontWeight: '700',
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
    progressWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#00d2d3",
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.15,
        shadowRadius: 25,
        elevation: 10,
    },
    innerCircleText: { position: 'absolute', alignItems: 'center' },
    remainingValue: { fontSize: 58, fontWeight: '900', letterSpacing: -2 },
    unitText: { fontSize: 18, color: '#b2bec3', fontWeight: '600', marginTop: -5 },
    totalInfo: { marginTop: 30, fontSize: 16, color: '#d1d8e0', fontWeight: '500' },
    inputArea: { flexDirection: 'row', alignItems: 'center', gap: 15 },
    inputWrapper: { backgroundColor: '#f8f9fa', borderRadius: 22, borderWidth: 1.5, borderColor: '#f1f2f6' },
    input: { width: 130, height: 60, fontSize: 24, textAlign: 'center', fontWeight: '700', color: '#2d3436' },
    button: {
        backgroundColor: '#00d2d3',
        width: 60,
        height: 60,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#00d2d3',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4, shadowRadius: 15, elevation: 12,
    },
    buttonText: { color: 'white', fontSize: 40, fontWeight: '300', marginTop: -4 },
});