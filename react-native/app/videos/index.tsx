import { View, Text, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { VideoLayout } from '@/data/videos';
import { router } from 'expo-router';
import {Image} from "expo-image";
import React from "react";
import axios from "axios";
export default function VideoList() {
    const [videos, setVideos] = React.useState([]);

    React.useEffect(() => {
        axios.get("http://localhost:5000/api/videos")
            .then(res => {
                setVideos(res.data);
                console.log(res.data);
            })
            .catch(err => console.error("Fetch error:", err));
    }, []);

    const renderVideo = ({ item }: { item: VideoLayout }) => {
        return (
            <TouchableOpacity style={styles.card} onPress={() => router.push(`/videos/${item["_id"]}`)}>
                <View style={styles.row}>
                    <Image style={styles.thumb} source={"https://img.youtube.com/vi/" + item.video_id + "/maxresdefault.jpg"}/>
                    <View style={styles.info}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Button onPress={() => {router.push(`/videos/${item["_id"]}`)}} title="View Video" accessibilityLabel={"Return to Videos"} />
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={videos}
                keyExtractor={(video) => video["_id"]}
                renderItem={renderVideo}
                ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
                contentContainerStyle={{ padding: 16 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    card: { backgroundColor: '#fff', borderRadius: 12, padding: 12, elevation: 2 },
    row: { flexDirection: 'row', alignItems: 'center' }, // Flexbox row
    thumb: { width: 64, height: 64, backgroundColor: '#eee', borderRadius: 12, marginRight: 12 },
    info: { flex: 1, justifyContent: 'center' }, // Flex child grows
    name: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
});