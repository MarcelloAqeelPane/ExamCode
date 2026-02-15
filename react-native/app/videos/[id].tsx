import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import React from "react";
import axios from "axios";
import {VideoLayout} from "@/data/videos";
export default function VideoDetails() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [video, setVideo] = React.useState<VideoLayout|null>(null);

    React.useEffect(() => {
        // Fetch the specific video by ID from your API
        axios.get(`http://localhost:5000/api/videos/${id}`)
            .then(res => setVideo(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!video) return <View style={styles.hero}>Loading.. </View>;

    return (
        <View style={styles.container}>
            <View style={styles.hero} />
            <iframe width="560" height="315" src={"https://www.youtube.com/embed/" + video.video_id}
                    title="YouTube video player" frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen></iframe>
            <Text style={styles.name}>{video.name}</Text>
            <Text style={styles.desc}>{video.description}</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    hero: { width: '100%', height: 200, backgroundColor: '#eee', borderRadius: 16, marginBottom: 16 },
    name: { fontSize: 20, fontWeight: '700', marginBottom: 6 },
    desc: { fontSize: 14, lineHeight: 20, opacity: 0.9 },
});