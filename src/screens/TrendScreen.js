import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Keyboard } from 'react-native'; // <--- Oben bei den anderen Imports hinzufügen


export default function TrendScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Deine Kalorien-Entwicklung</Text>

            <LineChart
                data={{
                    labels: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
                    datasets: [{ data: [2100, 2300, 1950, 2200, 1800, 2500, 2050] }]
                }}
                width={Dimensions.get("window").width - 40} // Bildschirmbreite minus Padding
                height={220}
                yAxisSuffix=" kcal"
                chartConfig={{
                    backgroundColor: "#ffffff",
                    backgroundGradientFrom: "#ffffff",
                    backgroundGradientTo: "#ffffff",
                    decimalPlaces: 0,
                    color: (opacity = 1) => `rgba(46, 204, 113, ${opacity})`, // Dein Styleguide Grün
                    labelColor: (opacity = 1) => `rgba(100, 100, 100, ${opacity})`,
                    style: { borderRadius: 16 },
                    propsForDots: { r: "5", strokeWidth: "2", stroke: "#2ecc71" }
                }}
                bezier
                style={styles.chart}
            />

            <View style={styles.card}>
                <Text style={styles.predictionText}>
                    Prognose: Wenn du diesen Trend beibehältst, verlierst du ca. 0.3kg diese Woche.
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa', alignItems: 'center' },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, alignSelf: 'flex-start', color: '#333' },
    chart: { marginVertical: 8, borderRadius: 16, elevation: 3 },
    card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginTop: 20, width: '100%', elevation: 2 },
    predictionText: { fontSize: 16, color: '#333', lineHeight: 24 }
});