import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Text, View } from "react-native";
import axiosClient from "../../api/axiosClient";
export default function ProfileScreen() {
    const [me, setMe] = useState<any>(null);
    useEffect(() => {
        (async () => {
            const token = await AsyncStorage.getItem("token");
            if (!token) { router.replace("/auth/login"); return; }
            try {
                const { data } = await axiosClient.get("/api/users/me");
                setMe(data);
            } catch {
                router.replace("/auth/login");
            }
        })();
    }, []);

    // adding logout feature to remove the token
    const logout = async () => {
        await AsyncStorage.removeItem("token");
        router.replace("/auth/login");
    };

    return (
        <View style={{ flex:1, padding:16 }}>
            <Text style={{ fontSize:22, marginBottom:12 }}>Profile</Text>
            {me ? <Text>
                Id: {me._id}<br/>
                Name: {me.name}<br/>
                Email: {me.email}<br/>
                Created At: {me.createdAt}<br/>
                Updated At: {me.updatedAt}<br/>
            </Text> : <Text>Welcome</Text>}
            <Button title="View Videos" onPress={clicked => {router.replace("/videos")}}/>
            <Button title="Logout" onPress={logout} />
        </View>
    );
}