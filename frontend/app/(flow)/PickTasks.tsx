import { useState } from "react";
import Add from "@/components/Add";
import Button from "@/components/Button";
import ThemedText from "@/components/ThemedText";
import { Colors } from "@/constants/theme";
import { TaskItem } from "@/components/CheckItem";
import { router } from "expo-router";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useApp } from "../../context/AppContext";
import { useAuth } from "@/context/AuthContext";
import Waves from "@/components/Waves";


export default function PickTasks() {
  const { todos, setTodos } = useApp();

  const { logout } = useAuth();

  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTask, setNewTask] = useState("");

  

  const toggleTask = (id: number) => {
    setTodos(
      todos.map((task) =>
        task.id === id ? { ...task, checked: !task.checked } : task,
      ),
    );
  };

  const removeTask = (id: number) => {
    setTodos(todos.filter((task) => task.id !== id));
  };


  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="w-full h-full p-5 pt-10 items-center">
        <View className="absolute bottom-0 left-0 right-0">
          <Image source={require("../../assets/images/sun.png")} className="h-80 w-80 right-0" />
          <Waves></Waves>
        </View>
        <View className="w-full flex-row">
          <View className="w-[60%]">
            <ThemedText type="subtitle">What’s on your to-do list today?</ThemedText>
            <ThemedText type="small">Select your tasks, add new ones or upload a template.</ThemedText>
          </View>
          <Image source={require("../../assets/images/splash.png")} />
        </View>
        <View className="h-10" />
        <View className="h-[300px] w-[90%]" >

          <FlatList
            data={todos}
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onToggle={toggleTask}
                onRemove={removeTask}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
          />
        </View>
        <View className="w-[90%] items-center justify-center">
          <TouchableOpacity 
          onPress={()=>router.navigate("/(flow)/addTask")}
            className="w-full my-1 rounded-full bg-white p-4 items-center flex-row justify-start gap-5"
          >
            <Add/>
            <ThemedText themeColor="textMuted">Add Task</ThemedText>
          </TouchableOpacity>
          <Button text="Load template" onPress={() => router.navigate("/(flow)/loadTemplate")} />
        </View>
      </View>
    </KeyboardAvoidingView >
  );
}