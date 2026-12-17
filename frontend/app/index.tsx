import ThemedText from "@/components/ThemedText";
import { useAuth } from "@/context/AuthContext";
import SafeAsyncStorage from "@/utils/SafeAsyncStorage";
import { router } from "expo-router";
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";


export default function App() {

  const { isLoggedIn, isLoading, logout } = useAuth();

  // checken ob User noch eingeloggt ist
  React.useEffect(() => {
    if (isLoading) return;
    if (!isLoggedIn) router.replace("/(auth)/Sign-in");
  }, [isLoggedIn, isLoading])

  // checken ob neuer Tag begonnen hat
  React.useEffect(() => {
    const checkLastDate = async () => {
      const lastDate = await SafeAsyncStorage.getItem("lastDate");

      const lastOnlineDate = lastDate ? new Date(lastDate) : null;

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      const wasYesterday =
        lastOnlineDate !== null &&
        lastOnlineDate.getDate() === yesterday.getDate() &&
        lastOnlineDate.getMonth() === yesterday.getMonth() &&
        lastOnlineDate.getFullYear() === yesterday.getFullYear();

        if (wasYesterday) router.replace("/(flow)/PickTasks");
    }
    checkLastDate();
  })
  return (
    <View className="bg-background h-full items-center justify-center">
      <Text>Index</Text>
      <TouchableOpacity
        onPress={logout}
      >
        <ThemedText>Logout</ThemedText>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>router.navigate("/(flow)/PickTasks")}>
        <ThemedText>Pickme</ThemedText>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>router.navigate("/(flow)/loadingScreen")}>
        <ThemedText>Load</ThemedText>
      </TouchableOpacity>
    </View>
  )
}