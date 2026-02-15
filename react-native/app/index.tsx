import { View, Text, Button, StyleSheet } from 'react-native';
import { router } from 'expo-router';
export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}> ✦ The Woodworking Flowers ✦ — Home</Text>
            <Text style={styles.subtitle}>Easily, quickly and safely learn woodworking from our collection of tutorials.</Text>
            <Button title="View Videos" onPress={() => router.push('/videos')} />
            <Button title="View Profile" onPress={() => router.push('/profile')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
    title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
    subtitle: { fontSize: 14, opacity: 0.8, marginBottom: 16, textAlign: 'center' },
});