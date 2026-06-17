import { StyleSheet, Text, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: 'transparent',
    },
    scrollView: {
        backgroundColor: 'transparent',
    },
    locationPill: {
        backgroundColor: 'rgba(255, 255, 255, 0.07)',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
        alignSelf: 'center',
        marginBottom: 30,
    },
    locationText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    cardsContainer: {
        gap: 16,
    },
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.07)',
        borderRadius: 12,
        padding: 30,
        marginBottom: 12,
    },
    card2: {
        backgroundColor: 'rgba(42, 8, 12, 0.5)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    cardTitle: {
        color: '#D4AF37',
        fontSize: 12,
        fontWeight: '500',
        opacity: 0.7,
        marginBottom: 8,
    },
    cardContent: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    cardContent2: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
        fontWeight: '600',
    },
    divider: {
        alignSelf: 'center',
        width: '20%',
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.07)',
        marginBottom: 10,
    },
    divider2: {
        width: 2,
        backgroundColor: 'rgba(255, 255, 255, 0.07)',
        marginVertical: 10,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: '100%',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
    }
});

export default function WeatherScreen() {
    const [date, setDate] = useState(dayjs());

    useEffect(() => {
        setInterval(() => {
            setDate(dayjs());
        }, 1000 * 1);
    }, []);

    return (
        <View style={{ flex: 1 }}>
            <LinearGradient
                colors={['#4A0E17', '#2A080C']}
                style={styles.background}
            />
            <SafeAreaView style={styles.container}>
                <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

                    <View style={styles.locationPill}>
                        <Text style={styles.locationText}> <Ionicons name="location" size={12} color="#D4AF37" /> NASUGBU BATANGAS, PH</Text>
                    </View>

                    <View style={styles.cardsContainer}>
                        <View style={styles.card}>
                            <Text style={styles.cardTitle}> <Ionicons name="time-outline" size={16} color="#D4AF37" /> CURRENT TIME</Text>
                            <Text style={{ ...styles.cardContent, fontSize: 28, marginBottom: 4 }}>{date.format('hh:mm:ss A')}</Text>
                            <Text style={styles.cardContent2}> <Ionicons name="calendar-outline" size={12} color="rgba(255, 255, 255, 0.5)" /> {date.format('dddd, MMMM D, YYYY')}</Text>
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.cardTitle}> <Ionicons name="help-outline" size={16} color="#D4AF37" /> WEATHER UPDATES</Text>
                            <Text style={{ ...styles.cardContent, fontSize: 32, fontWeight: 'bold' }}>31°C</Text>
                            <Text style={{ ...styles.cardContent, marginBottom: 20 }}>Partly Cloudy</Text>

                            <View style={{ ...styles.card2, flexDirection: 'row', justifyContent: 'space-around' }}>
                                <View style={{ flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                                    <Text style={styles.cardContent2}>Humidity</Text>
                                    <Text style={styles.cardContent}>65%</Text>
                                </View>
                                <View style={styles.divider2} />
                                <View style={{ flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                                    <Text style={styles.cardContent2}>Wind</Text>
                                    <Text style={styles.cardContent}>13 km/h</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.cardTitle}> <Ionicons name="logo-react" size={16} color="#D4AF37" /> REACT NATIVE</Text>
                            <Text style={{ ...styles.cardContent, textAlign: 'center', fontSize: 28 }}>SIR MAGS</Text>
                        </View>

                    </View>
                </ScrollView>
                <View style={styles.footer}>
                    <View style={styles.divider}></View>
                    <Text style={{ ...styles.cardContent2, fontSize: 12, opacity: 0.8, textAlign: 'center' }}>
                        <Ionicons name="logo-react" size={16} color="#D4AF37" /> REACT NATIVE - LIVE MONITOR
                    </Text>

                </View>
            </SafeAreaView>
        </View>

    );
}


